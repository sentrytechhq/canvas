import { emailConfigured } from "../services/email";
import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { z } from "zod";
import type { Pool } from "pg";
import { authClient, budget, identify } from "../core/security";
import { registration, uuid, mobile, fullName } from "../core/validation";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import { issue } from "../services/challenges";
import { audit } from "../core/audit";
import { location } from "../services/datasets";
import { checkRegistrationRole } from "../services/registration-role";
import { listNotifications } from '../services/notifications';
const wrap =
  (f: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    f(req, res).catch(next);
  };
export function accountsRouter(pool: Pool) {
  const router = Router();
  router.post(
    "/auth/buyers/register",
    wrap(async (req, res) => {
      const body = registration.parse(req.body);
      await budget(pool, `register:${req.ip}`, 10, 900);
      // Prevent draft acceptance values being presented as published agreements.
      const terms = process.env.CANVAS_TERMS_VERSION,
        privacy = process.env.CANVAS_PRIVACY_VERSION;
      if (!terms || !privacy)
        throw new ApiError(
          503,
          "POLICY_NOT_CONFIGURED",
          "Registration agreements have not been configured.",
        );
      must(
        body.acceptances.some(
          (a) => a.documentType === "terms" && a.version === terms,
        ) &&
          body.acceptances.some(
            (a) => a.documentType === "privacy_notice" && a.version === privacy,
          ),
        "AGREEMENT_VERSION",
        "Review the current agreements.",
      );
      if (
        !process.env.CANVAS_CODE_SECRET ||
        Buffer.byteLength(process.env.CANVAS_CODE_SECRET) < 32 ||
        !emailConfigured()
      )
        throw new ApiError(
          503,
          "VERIFICATION_UNAVAILABLE",
          "Registration verification is unavailable.",
        );
      const client = authClient();
      await checkRegistrationRole(pool, body.email, "buyer");
      const created = await client.auth.admin.createUser({
        email: body.email,
        password: body.password,
        email_confirm: true,
      });
      // An ambiguous/incomplete previous creation is recoverable only with the correct managed password.
      const login = await client.auth.signInWithPassword({
        email: body.email,
        password: body.password,
      });
      if (login.error || !login.data.session)
        throw new ApiError(
          created.error ? 409 : 503,
          "REGISTRATION_UNAVAILABLE",
          created.error
            ? "Email is already in use or registration cannot continue."
            : "Registration could not finish. Retry safely.",
        );
      const user = login.data.user,
        session = login.data.session;
      const sessionId = JSON.parse(
        Buffer.from(
          session.access_token.split(".")[1]!,
          "base64url",
        ).toString(),
      ).session_id;
      await transaction(pool, async (c) => {
        await c.query("select pg_advisory_xact_lock(hashtext($1))", [user.id]);
        await checkRegistrationRole(c, body.email, "buyer");
        const old = await c.query(
          "select * from public.buyer where buyer_id=$1",
          [user.id],
        );
        if (old.rows[0]) {
          must(
            old.rows[0].mobile_number === body.mobile,
            "ACCOUNT_CONFLICT",
            "Existing registration details differ. Sign in or recover the account.",
          );
        } else
          await c.query(
            "insert into public.buyer(buyer_id,full_name,mobile_number,date_of_birth) values($1,$2,$3,$4)",
            [user.id, body.fullName, body.mobile, body.dateOfBirth],
          );
        for (const a of body.acceptances)
          await c.query(
            "insert into public.terms_acceptance(buyer_id,document_type,version) values($1,$2,$3) on conflict do nothing",
            [user.id, a.documentType, a.version],
          );
        await c.query(
          `insert into canvas_private.verified_sessions(session_id,user_id,absolute_expires_at) values($1,$2,clock_timestamp()+interval '8 hours') on conflict do nothing`,
          [sessionId, user.id],
        );
        await audit(c, {
          actor: user.id,
          action: "buyer_registration",
          agreementVersions: body.acceptances,
        });
      });
      const challenge = await issue(
        pool,
        user.id,
        sessionId,
        "registration",
        body.email,
      );
      res.status(202).json({
        ...challenge,
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        verificationRequired: true,
      });
    }),
  );
  router.patch(
    "/buyer/profile",
    wrap(async (req, res) => {
      const a = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (a.role !== "buyer")
        throw new ApiError(403, "ROLE_DENIED", "Buyer access required.");
      const b = z
        .object({ fullName: fullName.optional(), mobile: mobile.optional() })
        .strict()
        .refine((v) => Object.keys(v).length > 0)
        .parse(req.body);
      const r = await pool.query(
        "update public.buyer set full_name=coalesce($2,full_name),mobile_number=coalesce($3,mobile_number) where buyer_id=$1 returning buyer_id,full_name,mobile_number",
        [a.id, b.fullName ?? null, b.mobile ?? null],
      );
      res.json(r.rows[0]);
    }),
  );
  router.get(
    "/buyer/addresses",
    wrap(async (req, res) => {
      const a = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (a.role !== "buyer")
        throw new ApiError(403, "ROLE_DENIED", "Buyer access required.");
      res.json({
        items: (
          await pool.query(
            "select * from public.delivery_address where buyer_id=$1 and archived_at is null order by created_at,address_id",
            [a.id],
          )
        ).rows,
      });
    }),
  );
  const address = z
    .object({
      province: z.string().trim().min(1).max(100),
      cityMunicipality: z.string().trim().min(1).max(100),
      barangay: z.string().trim().min(1).max(100),
      street: z.string().trim().min(1).max(255),
    })
    .strict();
  router.post(
    "/buyer/addresses",
    wrap(async (req, res) => {
      const a = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (a.role !== "buyer")
        throw new ApiError(403, "ROLE_DENIED", "Buyer access required.");
      const b = address.parse(req.body);
      await location(pool, b);
      res
        .status(201)
        .json(
          (
            await pool.query(
              "insert into public.delivery_address(buyer_id,province,city_municipality,barangay,street) values($1,$2,$3,$4,$5) returning *",
              [a.id, b.province, b.cityMunicipality, b.barangay, b.street],
            )
          ).rows[0],
        );
    }),
  );
  router.get(
    "/:role/notifications",
    wrap(async (req, res) => {
      const a = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const limit = z.coerce
        .number()
        .int()
        .min(1)
        .max(100)
        .default(30)
        .parse(req.query.limit);
      const snapshot = z.string().datetime().optional().parse(req.query.snapshot);
      const cursor = z.string().max(2000).optional().parse(req.query.cursor);
      must(!cursor || snapshot, 'CURSOR_INVALID', 'Use the original notification snapshot with its cursor.');
      res.json(await listNotifications(pool,a,{limit,snapshot,cursor}));
    }),
  );
  router.patch(
    '/:role/notifications/read-all',
    wrap(async (req,res) => {
      const a = await identify(pool,req.headers.authorization,true,true);
      if (req.params.role !== a.role) throw new ApiError(403,'ROLE_DENIED','Access denied.');
      await pool.query(`update public.notification set read_at=clock_timestamp() where ${a.role}_id=$1 and read_at is null`,[a.id]);
      res.json({ok:true});
    }),
  );
  router.get(
    '/:role/notifications/unread-count',
    wrap(async (req,res) => {
      const a = await identify(pool,req.headers.authorization,true,false);
      if (req.params.role !== a.role) throw new ApiError(403,'ROLE_DENIED','Access denied.');
      const result = await pool.query(`select count(*)::int as count from public.notification where ${a.role}_id=$1 and read_at is null`,[a.id]);
      res.json({unreadCount:Number(result.rows[0].count)});
    }),
  );
  router.patch(
    "/:role/notifications/:id/read",
    wrap(async (req, res) => {
      const a = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const r = await pool.query(
        `update public.notification set read_at=coalesce(read_at,clock_timestamp()) where notification_id=$1 and ${a.role}_id=$2 returning notification_id,read_at`,
        [uuid.parse(req.params.id), a.id],
      );
      if (!r.rowCount)
        throw new ApiError(404, "NOT_FOUND", "Notice unavailable.");
      res.json(r.rows[0]);
    }),
  );
  return router;
}
