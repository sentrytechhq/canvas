import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { randomBytes, randomUUID } from "node:crypto";
import { wrap, actorFor } from "../core/http";
import { email, password, uuid } from "../core/validation";
import { ApiError } from "../core/errors";
import { transaction } from "../core/db";
import { authClient, budget } from "../core/security";
import { fingerprint, codeDigest, matchesDigest } from "../core/crypto";
import { issue } from "../services/challenges";
import { audit } from "../core/audit";
import { sendEmailChangeNotice } from "../services/email";
import { recoveryRequestPolicy } from "../core/code-request-limit";
async function capability(
  pool: Pool,
  id: string,
  code: string,
  purpose: string,
  userId?: string,
  sessionId?: string,
) {
  const secret = process.env.CANVAS_CODE_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32)
    throw new ApiError(503, "CODE_CONFIGURATION", "Verification unavailable.");
  const raw = randomBytes(32).toString("base64url");
  const valid = await transaction(pool, async (c) => {
    const owner = (
      await c.query(
        "select user_id from canvas_private.email_challenges where challenge_id=$1",
        [id],
      )
    ).rows[0];
    if (!owner) return false;
    await c.query(
      "select user_id from canvas_private.identity_registry where user_id=$1 for update",
      [owner.user_id],
    );
    if (
      (
        await c.query(
          "select 1 from canvas_private.email_challenges where user_id=$1 and cooldown_until>clock_timestamp() limit 1",
          [owner.user_id],
        )
      ).rowCount
    )
      return false;
    const r = (
      await c.query(
        `select *,expires_at>clock_timestamp() as valid from canvas_private.email_challenges where challenge_id=$1 and purpose=$2 and ($3::uuid is null or user_id=$3) and ($4::uuid is null or session_id=$4) for update`,
        [id, purpose, userId ?? null, sessionId ?? null],
      )
    ).rows[0];
    if (
      !r ||
      !r.valid ||
      !r.delivered_at ||
      r.consumed_at ||
      r.invalidated_at ||
      r.attempts >= 5
    )
      return false;
    if (!matchesDigest(codeDigest(secret, id, code), r.digest)) {
      await c.query(
        "update canvas_private.email_challenges set attempts=attempts+1,cooldown_until=case when attempts=4 then clock_timestamp()+interval '15 minutes' else cooldown_until end where challenge_id=$1",
        [id],
      );
      return false;
    }
    await c.query(
      "update canvas_private.email_challenges set consumed_at=clock_timestamp() where challenge_id=$1",
      [id],
    );
    await c.query(
      "insert into canvas_private.account_capabilities(capability_hash,user_id,purpose,context,expires_at) values($1,$2,$3,$4,clock_timestamp()+interval '5 minutes')",
      [
        fingerprint(raw),
        r.user_id,
        purpose,
        { ...r.context, sessionId: r.session_id },
      ],
    );
    return true;
  });
  if (!valid)
    throw new ApiError(
      422,
      "INVALID_CODE",
      "Code is incorrect, expired or unavailable.",
    );
  return raw;
}
export function accountSecurityRouter(pool: Pool) {
  const r = Router();
  r.post(
    "/auth/recovery",
    wrap(async (req, res) => {
      const b = z.object({ email }).strict().parse(req.body);
      const limits = recoveryRequestPolicy(b.email);
      await budget(pool, `${limits.ipBucket}:${req.ip}`, limits.ipLimit, 900);
      await budget(pool, `recovery-account:${b.email}`, limits.accountLimit, 900);
      let id = randomUUID();
      const user = (
        await pool.query(
          "select u.id from auth.users u join canvas_private.identity_registry i on i.user_id=u.id where lower(u.email)=$1",
          [b.email],
        )
      ).rows[0];
      if (user) {
        try {
          id = (await issue(pool, user.id, null, "recovery", b.email))
            .challengeId;
        } catch {
          /* Same response for unknown, throttled or undelivered account. No false delivery claim. */
        }
      }
      res.status(202).json({
        recoveryId: id,
        message:
          "If the account is eligible, a verification email will be sent.",
      });
    }),
  );
  r.post(
    "/auth/recovery/verify",
    wrap(async (req, res) => {
      const b = z
        .object({ recoveryId: uuid, code: z.string().regex(/^\d{6}$/) })
        .strict()
        .parse(req.body);
      await budget(pool, `recovery-verify:${req.ip}`, 10, 900);
      res.json({
        resetCapability: await capability(
          pool,
          b.recoveryId,
          b.code,
          "recovery",
        ),
        expiresInSeconds: 300,
      });
    }),
  );
  r.post(
    "/auth/recovery/reset",
    wrap(async (req, res) => {
      const b = z
        .object({
          resetCapability: z.string().min(40).max(60),
          newPassword: password,
          passwordConfirmation: z.string(),
        })
        .strict()
        .refine((v) => v.newPassword === v.passwordConfirmation)
        .parse(req.body);
      await budget(pool, `recovery-reset:${req.ip}`, 10, 900);
      await apply(pool, b.resetCapability, "recovery", {
        password: b.newPassword,
      });
      res.status(204).end();
    }),
  );
  r.post(
    "/account/changes/:purpose",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      const purpose = z
        .enum(["email_change", "password_change"])
        .parse(req.params.purpose);
      const b = z
        .object({
          currentPassword: z.string().min(1).max(1024),
          newEmail: email.optional(),
        })
        .strict()
        .parse(req.body);
      if (purpose === "email_change" && !b.newEmail)
        throw new ApiError(422, "EMAIL_REQUIRED", "Enter the new email.");
      await budget(pool, `account-change:${a.id}`, 5, 900);
      const client = authClient(),
        existing = await client.auth.getUser(a.token);
      if (!existing.data.user?.email)
        throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
      const check = await client.auth.signInWithPassword({
        email: existing.data.user.email,
        password: b.currentPassword,
      });
      if (check.error || !check.data.session)
        throw new ApiError(
          401,
          "INVALID_PASSWORD",
          "Current password is incorrect.",
        );
      await client.auth.admin.signOut(check.data.session.access_token, "local");
      res
        .status(202)
        .json(
          await issue(
            pool,
            a.id,
            a.sessionId,
            purpose,
            purpose === "email_change" ? b.newEmail! : existing.data.user.email,
            purpose === "email_change" ? { newEmail: b.newEmail } : null,
          ),
        );
    }),
  );
  r.post(
    "/account/changes/:purpose/verify",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req),
        purpose = z
          .enum(["email_change", "password_change"])
          .parse(req.params.purpose),
        b = z
          .object({ challengeId: uuid, code: z.string().regex(/^\d{6}$/) })
          .strict()
          .parse(req.body);
      await budget(pool, `change-verify:${a.id}`, 10, 900);
      res.json({
        capability: await capability(
          pool,
          b.challengeId,
          b.code,
          purpose,
          a.id,
          a.sessionId,
        ),
        expiresInSeconds: 300,
      });
    }),
  );
  r.post(
    "/account/changes/:purpose/confirm",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req),
        purpose = z
          .enum(["email_change", "password_change"])
          .parse(req.params.purpose),
        b = z
          .object({
            capability: z.string().min(40).max(60),
            newPassword: password.optional(),
            passwordConfirmation: z.string().optional(),
          })
          .strict()
          .parse(req.body);
      if (
        purpose === "password_change" &&
        (!b.newPassword || b.newPassword !== b.passwordConfirmation)
      )
        throw new ApiError(
          422,
          "PASSWORD_MISMATCH",
          "Confirm the new password.",
        );
      await apply(
        pool,
        b.capability,
        purpose,
        purpose === "password_change" ? { password: b.newPassword! } : null,
        a.id,
        a.sessionId,
      );
      res.status(204).end();
    }),
  );
  return r;
}
async function apply(
  pool: Pool,
  raw: string,
  purpose: string,
  change: { password: string } | null,
  userId?: string,
  sessionId?: string,
) {
  const hash = fingerprint(raw);
  const cap = (
    await pool.query(
      `update canvas_private.account_capabilities set claimed_at=clock_timestamp() where capability_hash=$1 and purpose=$2 and claimed_at is null and consumed_at is null and expires_at>clock_timestamp() and ($3::uuid is null or user_id=$3) and ($4::text is null or context->>'sessionId'=$4) returning *`,
      [hash, purpose, userId ?? null, sessionId ?? null],
    )
  ).rows[0];
  if (!cap)
    throw new ApiError(
      422,
      "CAPABILITY_UNAVAILABLE",
      "Verification is expired, already used or unavailable.",
    );
  // Reserve once before external work. Ambiguous provider failure requires fresh verification.
  const client = authClient();
  let oldEmail: string | undefined;
  if (purpose === "email_change") {
    const previous = await client.auth.admin.getUserById(cap.user_id);
    oldEmail = previous.data.user?.email;
    if (previous.error || !oldEmail) throw new ApiError(503, "ACCOUNT_CHANGE_UNAVAILABLE", "Verify again before retrying.");
  }
  const result = await client.auth.admin.updateUserById(
    cap.user_id,
    change ?? { email: cap.context.newEmail, email_confirm: true },
  );
  await transaction(pool, async (c) => {
    await c.query(
      "update canvas_private.verified_sessions set revoked_at=coalesce(revoked_at,clock_timestamp()),verified_at=null where user_id=$1",
      [cap.user_id],
    );
    if (!result.error)
      await c.query(
        "update canvas_private.account_capabilities set consumed_at=clock_timestamp() where capability_hash=$1",
        [hash],
      );
    await audit(c, {
      actor: cap.user_id,
      action: result.error ? "account_change_failed" : purpose,
    });
  });
  if (result.error)
    throw new ApiError(
      503,
      "ACCOUNT_CHANGE_UNAVAILABLE",
      "Account change could not be confirmed. Verify again before retrying.",
    );
  if (oldEmail && oldEmail !== cap.context.newEmail) {
    try { await sendEmailChangeNotice(oldEmail); }
    catch { await transaction(pool, c => audit(c, {actor: cap.user_id, action: "email_change_notice_failed"})); }
  }
}
