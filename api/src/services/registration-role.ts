import type { Pool, PoolClient } from "pg";
import { ApiError } from "../core/errors";

/** Keep retry recovery within one role; the registry constraint also guards races. */
export async function checkRegistrationRole(
  db: Pick<Pool | PoolClient, "query">,
  value: string,
  role: "buyer" | "supplier",
) {
  const { rows } = await db.query(
    `select r.role from canvas_private.identity_registry r
     join auth.users u on u.id=r.user_id where lower(u.email)=lower($1)`,
    [value],
  );
  if (rows[0] && rows[0].role !== role)
    throw new ApiError(409, "EMAIL_ROLE_CONFLICT",
      "This email is already registered with another account role. Use a different email to register.");
}
