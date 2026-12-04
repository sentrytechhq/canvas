import type { Request, Response, NextFunction } from "express";
import type { Pool } from "pg";
import { identify } from "./security";
import { ApiError } from "./errors";
export const wrap =
  (f: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    f(req, res).catch(next);
  };
export async function actorFor(
  pool: Pool,
  req: Request,
  role?: "buyer" | "supplier",
) {
  const a = await identify(
    pool,
    req.headers.authorization,
    true,
    !["GET", "HEAD"].includes(req.method),
  );
  if (role && a.role !== role)
    throw new ApiError(403, "ROLE_DENIED", "Access denied.");
  return a;
}
