import type { Pool } from "pg";
import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import { transaction } from "../core/db";
import { codeDigest, generateCode, matchesDigest } from "../core/crypto";
import { ApiError } from "../core/errors";
import { codeRequestLimit } from "../core/code-request-limit";
let mailTransport: ReturnType<typeof nodemailer.createTransport> | undefined;

function verificationMailer() {
  return mailTransport ??= nodemailer.createTransport({
    pool: true,
    maxConnections: 2,
    maxMessages: 100,
    service: "gmail",
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}
function secret(): string {
  const value = process.env.CANVAS_CODE_SECRET;
  if (!value || Buffer.byteLength(value) < 32)
    throw new ApiError(
      503,
      "CODE_CONFIGURATION",
      "Verification is temporarily unavailable.",
    );
  return value;
}
export async function issue(
  pool: Pool,
  userId: string,
  sessionId: string | null,
  purpose:
    "login" | "registration" | "recovery" | "password_change" | "email_change",
  email: string,
  context: unknown = null,
) {
  const code = generateCode(),
    id = randomUUID(),
    digest = codeDigest(secret(), id, code);
  await transaction(pool, async (c) => {
    await c.query(
      "select user_id from canvas_private.identity_registry where user_id=$1 for update",
      [userId],
    );
    const { rows } = await c.query(
      `select (count(*) filter(where issued_at>clock_timestamp()-interval '15 minutes'))::int as sends,coalesce(max(issued_at)>clock_timestamp()-interval '60 seconds',false) as recent,coalesce(max(cooldown_until)>clock_timestamp(),false) as cooling from canvas_private.email_challenges where user_id=$1`,
      [userId],
    );
    if (rows[0].sends >= codeRequestLimit(email) || rows[0].recent || rows[0].cooling)
      throw new ApiError(
        429,
        "CODE_LIMIT",
        "Wait before requesting another code.",
      );
    await c.query(
      `update canvas_private.email_challenges set invalidated_at=clock_timestamp() where user_id=$1 and session_id is not distinct from $2::uuid and purpose=$3 and consumed_at is null and invalidated_at is null`,
      [userId, sessionId, purpose],
    );
    await c.query(
      `insert into canvas_private.email_challenges(challenge_id,user_id,session_id,purpose,digest,expires_at,context) values($1,$2,$3,$4,$5,clock_timestamp()+interval '5 minutes',$6)`,
      [id, userId, sessionId, purpose, digest, context],
    );
  });
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD)
    throw new ApiError(
      503,
      "MAIL_UNAVAILABLE",
      "Email delivery is unavailable; no business access has been granted.",
    );
  try {
    const sent = await verificationMailer().sendMail({
        from: process.env.GMAIL_USER,
        to: email,
        subject: "Canvas verification code",
        text: `Your Canvas code is ${code}. It expires in five minutes.`,
      });
    if (!sent.accepted?.some((recipient: string | { address: string }) =>
      (typeof recipient === "string" ? recipient : recipient.address).toLowerCase() === email.toLowerCase(),
    )) throw new Error("Recipient was not accepted.");
  } catch {
    throw new ApiError(
      503,
      "MAIL_UNAVAILABLE",
      "Email could not be sent; no business access has been granted.",
    );
  }
  await pool.query(
    "update canvas_private.email_challenges set delivered_at=clock_timestamp() where challenge_id=$1",
    [id],
  );
  return { challengeId: id, expiresInSeconds: 300, delivery: "sent" };
}
export async function verify(
  pool: Pool,
  userId: string,
  sessionId: string,
  id: string,
  code: string,
) {
  const digest = codeDigest(secret(), id, code);
  const outcome = await transaction(pool, async (c) => {
    await c.query(
      "select user_id from canvas_private.identity_registry where user_id=$1 for update",
      [userId],
    );
    if (
      (
        await c.query(
          "select 1 from canvas_private.email_challenges where user_id=$1 and cooldown_until>clock_timestamp() limit 1",
          [userId],
        )
      ).rowCount
    )
      return false;
    const { rows } = await c.query(
      `select *,expires_at>clock_timestamp() as unexpired from canvas_private.email_challenges where challenge_id=$1 and user_id=$2 and session_id=$3 for update`,
      [id, userId, sessionId],
    );
    const r = rows[0];
    if (
      !r ||
      !["login", "registration"].includes(r.purpose) ||
      !r.unexpired ||
      r.consumed_at ||
      r.invalidated_at ||
      !r.delivered_at ||
      r.attempts >= 5
    )
      return false;
    if (!matchesDigest(digest, r.digest)) {
      await c.query(
        `update canvas_private.email_challenges set attempts=attempts+1,cooldown_until=case when attempts=4 then clock_timestamp()+interval '15 minutes' else cooldown_until end where challenge_id=$1`,
        [id],
      );
      return false;
    }
    await c.query(
      "update canvas_private.email_challenges set consumed_at=clock_timestamp() where challenge_id=$1",
      [id],
    );
    await c.query(
      "update canvas_private.verified_sessions set verified_at=clock_timestamp(),last_activity_at=clock_timestamp() where session_id=$1 and user_id=$2 and revoked_at is null",
      [sessionId, userId],
    );
    return true;
  });
  if (!outcome)
    throw new ApiError(
      422,
      "INVALID_CODE",
      "Code is incorrect, expired or no longer available.",
    );
  return { verified: true };
}
