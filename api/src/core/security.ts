import type { Pool } from "pg";
import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { ApiError } from "./errors";
export type Actor = {
  id: string;
  sessionId: string;
  role: "buyer" | "supplier";
  token: string;
  email?: string;
};
export function authClient() {
  const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY)
    throw new Error("Server Auth configuration is missing.");
  return createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
export async function budget(
  pool: Pool,
  key: string,
  limit: number,
  seconds: number,
): Promise<void> {
  const digest = createHash("sha256").update(key).digest("hex");
  const { rows } = await pool.query(
    `insert into canvas_private.rate_limits(bucket_key,count,resets_at) values($1,1,clock_timestamp()+$2*interval '1 second')
 on conflict(bucket_key) do update set count=case when rate_limits.resets_at<=clock_timestamp() then 1 else rate_limits.count+1 end,
 resets_at=case when rate_limits.resets_at<=clock_timestamp() then clock_timestamp()+$2*interval '1 second' else rate_limits.resets_at end returning count`,
    [digest, seconds],
  );
  if (rows[0].count > limit)
    throw new ApiError(
      429,
      "RATE_LIMIT",
      "Too many requests. Try again later.",
    );
}
export async function identify(
  pool: Pool,
  authorization: string | undefined,
  verified = true,
  touch = false,
): Promise<Actor> {
  const token = authorization?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new ApiError(401, "AUTH_REQUIRED", "Sign in required.");
  const { data, error } = await authClient().auth.getUser(token);
  if (error || !data.user)
    throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
  let claims: { session_id?: string };
  try {
    claims = JSON.parse(
      Buffer.from(token.split(".")[1]!, "base64url").toString(),
    );
  } catch {
    throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
  }
  if (!claims.session_id)
    throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
  // Decode only AFTER provider verification. User-editable metadata never determines role.
  const { rows } = await pool.query(
    `select r.role,s.verified_at from canvas_private.identity_registry r
 join canvas_private.verified_sessions s on s.user_id=r.user_id
 join auth.sessions provider on provider.id=s.session_id and provider.user_id=s.user_id
 where r.user_id=$1 and s.session_id=$2 and s.revoked_at is null and s.absolute_expires_at>clock_timestamp()
 and (s.absolute_expires_at-s.created_at>interval '1 day' or s.last_activity_at>clock_timestamp()-interval '30 minutes')`,
    [data.user.id, claims.session_id],
  );
  if (!rows[0] || (verified && !rows[0].verified_at))
    throw new ApiError(
      401,
      "VERIFICATION_REQUIRED",
      "Complete sign-in verification.",
    );
  if (touch)
    await pool.query(
      "update canvas_private.verified_sessions set last_activity_at=clock_timestamp() where session_id=$1 and revoked_at is null",
      [claims.session_id],
    );
  return {
    id: data.user.id,
    sessionId: claims.session_id,
    role: rows[0].role,
    token,
    email: data.user.email,
  };
}
