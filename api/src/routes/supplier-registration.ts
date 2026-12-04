import { emailConfigured } from "../services/email";
import express, { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { randomBytes } from "node:crypto";
import { wrap } from "../core/http";
import { uuid, email, mobile, password, adult } from "../core/validation";
import { authClient, budget } from "../core/security";
import { fingerprint } from "../core/crypto";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import { upload } from "../services/files";
import { issue } from "../services/challenges";
import { audit } from "../core/audit";
import { checkRegistrationRole } from "../services/registration-role";
const agreements = z
  .array(
    z
      .object({
        documentType: z.enum(["terms", "privacy_notice", "supplier_terms"]),
        version: z.string().min(1).max(20),
      })
      .strict(),
  )
  .length(3)
  .refine((v) => new Set(v.map((a) => a.documentType)).size === 3);
function current(values: z.infer<typeof agreements>) {
  for (const [type, v] of [
    ["terms", process.env.CANVAS_TERMS_VERSION],
    ["privacy_notice", process.env.CANVAS_PRIVACY_VERSION],
    ["supplier_terms", process.env.CANVAS_SUPPLIER_TERMS_VERSION],
  ]) {
    if (!v)
      throw new ApiError(
        503,
        "POLICY_NOT_CONFIGURED",
        "Supplier agreements are not configured.",
      );
    must(
      values.some((a) => a.documentType === type && a.version === v),
      "AGREEMENT_VERSION",
      "Review current Supplier agreements.",
    );
  }
}
export function supplierRegistrationRouter(pool: Pool) {
  const r = Router();
  r.get(
    "/auth/suppliers/registration-attempts/:attemptId",
    wrap(async (req, res) => {
      await budget(pool, `supplier-stage-status:${req.ip}`, 30, 900);
      const id = uuid.parse(req.params.attemptId);
      const capability = z.string().min(40).max(60).parse(req.get("Registration-Capability"));
      const result = await pool.query(
        "select file_path is not null as uploaded from canvas_private.registration_attempts where attempt_id=$1 and capability_hash=$2 and expires_at>clock_timestamp()",
        [id, fingerprint(capability)],
      );
      if (!result.rows[0]) throw new ApiError(404, "NOT_FOUND", "Registration attempt unavailable.");
      res.json({ attemptId: id, uploaded: result.rows[0].uploaded });
    }),
  );
  r.post(
    "/auth/suppliers/registration-attempts",
    wrap(async (req, res) => {
      await budget(pool, `supplier-stage:${req.ip}`, 5, 900);
      const b = z.object({ acceptances: agreements }).strict().parse(req.body);
      current(b.acceptances);
      const capability = randomBytes(32).toString("base64url");
      const attempt = (
        await pool.query(
          "insert into canvas_private.registration_attempts(capability_hash,acceptances,expires_at) values($1,$2,clock_timestamp()+interval '1 hour') returning attempt_id",
          [fingerprint(capability), JSON.stringify(b.acceptances)],
        )
      ).rows[0];
      res.status(201).json({
        attemptId: attempt.attempt_id,
        capability,
        expiresInSeconds: 3600,
      });
    }),
  );
  r.post(
    "/auth/suppliers/registration-attempts/:attemptId/permit",
    express.raw({ type: "application/octet-stream", limit: "10mb" }),
    wrap(async (req, res) => {
      await budget(pool, `supplier-permit:${req.ip}`, 5, 900);
      const id = uuid.parse(req.params.attemptId),
        cap = z
          .string()
          .min(40)
          .max(60)
          .parse(req.get("Registration-Capability"));
      const attempt = (
        await pool.query(
          "select attempt_id from canvas_private.registration_attempts where attempt_id=$1 and capability_hash=$2 and expires_at>clock_timestamp() and claimed_by is null and file_path is null",
          [id, fingerprint(cap)],
        )
      ).rows[0];
      if (!attempt)
        throw new ApiError(
          404,
          "NOT_FOUND",
          "Registration attempt unavailable.",
        );
      must(
        Buffer.isBuffer(req.body),
        "BINARY_REQUIRED",
        "Send application/octet-stream.",
      );
      const f = await upload(req.body, "permit", `registration/${id}`);
      const saved = await pool.query(
        "update canvas_private.registration_attempts set file_path=$2,mime=$3,bytes=$4 where attempt_id=$1 and file_path is null and claimed_by is null returning attempt_id",
        [id, f.path, f.mime, f.bytes],
      );
      must(
        saved.rowCount,
        "UPLOAD_CONFLICT",
        "A permit has already been staged.",
      );
      res.status(201).json({ attemptId: id, uploaded: true });
    }),
  );
  r.post(
    "/auth/suppliers/register",
    wrap(async (req, res) => {
      await budget(pool, `supplier-register:${req.ip}`, 10, 900);
      const b = z
        .object({
          attemptId: uuid,
          capability: z.string().min(40).max(60),
          email,
          mobile,
          dateOfBirth: z.iso.date().refine((v) => adult(v)),
          password,
          passwordConfirmation: z.string(),
          storeName: z.string().trim().min(3).max(80),
          expiryDate: z.iso.date(),
        })
        .strict()
        .refine((v) => v.password === v.passwordConfirmation)
        .parse(req.body);
      must(
        b.expiryDate >=
          new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Manila",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          }).format(new Date()),
        "PERMIT_EXPIRED",
        "Provide a permit with a valid expiry date.",
      );
      if (
        !process.env.CANVAS_CODE_SECRET ||
        Buffer.byteLength(process.env.CANVAS_CODE_SECRET) < 32 ||
        !emailConfigured()
      )
        throw new ApiError(
          503,
          "VERIFICATION_UNAVAILABLE",
          "Registration verification unavailable.",
        );
      const attempt = (
        await pool.query(
          "select * from canvas_private.registration_attempts where attempt_id=$1 and capability_hash=$2 and expires_at>clock_timestamp() and file_path is not null",
          [b.attemptId, fingerprint(b.capability)],
        )
      ).rows[0];
      if (!attempt)
        throw new ApiError(
          404,
          "NOT_FOUND",
          "Registration attempt unavailable.",
        );
      current(attempt.acceptances);
      const client = authClient();
      await checkRegistrationRole(pool, b.email, "supplier");
      await client.auth.admin.createUser({
        email: b.email,
        password: b.password,
        email_confirm: true,
      });
      const login = await client.auth.signInWithPassword({
        email: b.email,
        password: b.password,
      });
      if (login.error || !login.data.session)
        throw new ApiError(
          409,
          "REGISTRATION_UNAVAILABLE",
          "Email is already in use or registration cannot continue.",
        );
      const user = login.data.user,
        session = login.data.session,
        sid = JSON.parse(
          Buffer.from(
            session.access_token.split(".")[1]!,
            "base64url",
          ).toString(),
        ).session_id;
      await transaction(pool, async (c) => {
        await c.query("select pg_advisory_xact_lock(hashtext($1))", [user.id]);
        await checkRegistrationRole(c, b.email, "supplier");
        const staged = (
          await c.query(
            "select * from canvas_private.registration_attempts where attempt_id=$1 for update",
            [b.attemptId],
          )
        ).rows[0];
        must(
          !staged.claimed_by || staged.claimed_by === user.id,
          "ATTEMPT_USED",
          "Registration attempt already used.",
        );
        const old = (
          await c.query(
            "select mobile_number from public.supplier where supplier_id=$1",
            [user.id],
          )
        ).rows[0];
        if (old)
          must(
            old.mobile_number === b.mobile,
            "ACCOUNT_CONFLICT",
            "Existing registration differs.",
          );
        else {
          await c.query(
            "insert into public.supplier(supplier_id,mobile_number,date_of_birth) values($1,$2,$3)",
            [user.id, b.mobile, b.dateOfBirth],
          );
          await c.query(
            "insert into public.store(supplier_id,store_name) values($1,$2)",
            [user.id, b.storeName],
          );
          await c.query(
            "insert into public.business_permit(supplier_id,file_path,expiry_date) values($1,$2,$3)",
            [user.id, staged.file_path, b.expiryDate],
          );
          await c.query(
            "insert into canvas_private.uploads(owner_id,kind,bucket,path,mime,bytes) values($1,'permit','permits',$2,$3,$4)",
            [user.id, staged.file_path, staged.mime, staged.bytes],
          );
        }
        for (const v of staged.acceptances)
          await c.query(
            "insert into public.terms_acceptance(supplier_id,document_type,version) values($1,$2,$3) on conflict do nothing",
            [user.id, v.documentType, v.version],
          );
        await c.query(
          "update canvas_private.registration_attempts set claimed_by=$2 where attempt_id=$1",
          [b.attemptId, user.id],
        );
        await c.query(
          "insert into canvas_private.verified_sessions(session_id,user_id,absolute_expires_at) values($1,$2,clock_timestamp()+interval '8 hours') on conflict do nothing",
          [sid, user.id],
        );
        await audit(c, { actor: user.id, action: "supplier_registration" });
      });
      res.status(202).json({
        ...(await issue(pool, user.id, sid, "registration", b.email)),
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        verificationRequired: true,
      });
    }),
  );
  return r;
}
