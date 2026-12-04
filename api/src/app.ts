import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import type { Pool } from "pg";
import { randomUUID } from "node:crypto";
import { z, ZodError } from "zod";
import { ApiError } from "./core/errors";
import { requestTiming } from './core/timing';
import { authClient, budget, identify } from "./core/security";
import { uuid, email } from "./core/validation";
import { issue, verify } from "./services/challenges";
import { SEARCH_VERSION } from "./services/search";
import { commerceRouter } from "./routes/commerce";
import { accountsRouter } from "./routes/accounts";
import { marketplaceRouter } from "./routes/marketplace";
import { reportsRouter } from "./routes/reports";
import { filesRouter } from "./routes/files";
import { settingsRouter } from "./routes/settings";
import { supplierRegistrationRouter } from "./routes/supplier-registration";
import { accountSecurityRouter } from "./routes/account-security";
import { checkoutRouter } from "./routes/checkout";
import { contractAliases } from "./routes/aliases";
import { featureContractsRouter } from "./routes/feature-contracts";
import { testingRouter, type TestingHarness } from "./routes/testing";
type AsyncRoute = (req: Request, res: Response) => Promise<unknown>;
const route =
  (fn: AsyncRoute) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res)).catch(next);
  };
export function createApp(pool: Pool, testing?: TestingHarness) {
  const app = express();
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.locals.requestId = randomUUID();
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "no-store");
    next();
  });
  app.use(requestTiming);
  app.use(express.json({ limit: "1mb" }));
  app.get("/health", (_req, res) =>
    res.json({ ok: true, service: "canvas-api", signInPolicy: "email-otp", searchVersion: SEARCH_VERSION }),
  );
  app.use("/v1", (req, _res, next) => {
    budget(pool, `ip:${req.ip}`, 100, 60).then(() => next(), next);
  });
  if (testing) app.use("/v1/testing", testingRouter(pool, testing));
  app.post(
    "/v1/auth/login",
    route(async (req, res) => {
      const body = z
        .object({ email, password: z.string().min(1).max(1024), role: z.enum(["buyer", "supplier"]), remember: z.boolean().default(false) })
        .strict()
        .parse(req.body);
      await budget(pool, `login-ip:${req.ip}`, 10, 900);
      await budget(pool, `login:${body.email}:${req.ip}`, 10, 900);
      const client = authClient();
      const { data, error } = await client.auth.signInWithPassword({ email: body.email, password: body.password });
      if (error || !data.session)
        throw new ApiError(
          401,
          "INVALID_LOGIN",
          "Email or password is incorrect.",
        );
      const claims = JSON.parse(
        Buffer.from(
          data.session.access_token.split(".")[1]!,
          "base64url",
        ).toString(),
      );
      const identity = await pool.query(
        `select role, exists(select 1 from canvas_private.email_challenges where user_id=$1 and purpose in ('registration','login') and consumed_at is not null and delivered_at is not null) as email_verified from canvas_private.identity_registry where user_id=$1`,
        [data.user.id],
      );
      if (!identity.rows[0])
        throw new ApiError(
          403,
          "INCOMPLETE_ACCOUNT",
          "Account setup is incomplete.",
        );
      if (identity.rows[0].role !== body.role) {
        // Revoke only this newly created provider session, never other devices.
        await client.auth.admin.signOut(data.session.access_token, "local");
        const label = identity.rows[0].role === "buyer" ? "Buyer" : "Seller";
        throw new ApiError(403, "LOGIN_ROLE_MISMATCH",
          `This account is registered as a ${label.toLowerCase()}. Please use ${label} sign-in.`);
      }
      if (!identity.rows[0].email_verified) {
        await client.auth.admin.signOut(data.session.access_token, "local");
        throw new ApiError(403, "EMAIL_VERIFICATION_REQUIRED", "Complete registration email verification before signing in.");
      }
      await pool.query(
        `insert into canvas_private.verified_sessions(session_id,user_id,absolute_expires_at) values($1,$2,clock_timestamp()+interval '8 hours')`,
        [claims.session_id, data.user.id],
      );
      const challenge = await issue(pool, data.user.id, claims.session_id, "login", body.email, { remember: body.remember });
      res.status(202).json({
        ...challenge,
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        verificationRequired: true,
        role: identity.rows[0].role,
      });
    }),
  );
  app.post(
    "/v1/auth/challenges/:challengeId/verify",
    route(async (req, res) => {
      const actor = await identify(pool, req.headers.authorization, false);
      const id = uuid.parse(req.params.challengeId);
      const { code } = z
        .object({ code: z.string().regex(/^\d{6}$/) })
        .strict()
        .parse(req.body);
      await budget(pool, `verify:${actor.id}:${req.ip}`, 10, 900);
      res.json(await verify(pool, actor.id, actor.sessionId, id, code));
    }),
  );
  app.post(
    "/v1/auth/challenges/:challengeId/resend",
    route(async (req, res) => {
      const actor = await identify(pool, req.headers.authorization, false);
      const id = uuid.parse(req.params.challengeId);
      const { rows } = await pool.query(
        "select purpose,context from canvas_private.email_challenges where challenge_id=$1 and user_id=$2 and session_id=$3",
        [id, actor.id, actor.sessionId],
      );
      if (!rows[0] || !["login", "registration"].includes(rows[0].purpose))
        throw new ApiError(404, "NOT_FOUND", "Challenge unavailable.");
      const { data, error } = await authClient().auth.getUser(actor.token);
      if (error || !data.user?.email)
        throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
      res
        .status(202)
        .json(
          await issue(
            pool,
            actor.id,
            actor.sessionId,
            rows[0].purpose,
            data.user.email,
            rows[0].context,
          ),
        );
    }),
  );
  app.post(
    "/v1/auth/logout",
    route(async (req, res) => {
      let actor;
      try {
        actor = await identify(pool, req.headers.authorization, false);
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) {
          res.status(204).end();
          return;
        }
        throw e;
      }
      await pool.query(
        "update canvas_private.verified_sessions set revoked_at=clock_timestamp(),verified_at=null where session_id=$1 and user_id=$2",
        [actor.sessionId, actor.id],
      );
      await authClient().auth.admin.signOut(actor.token, "local");
      res.status(204).end();
    }),
  );
  app.post(
    "/v1/auth/refresh",
    route(async (req, res) => {
      const b = z
        // Refresh tokens are opaque provider values, not fixed-length passwords or JWTs.
        .object({ refreshToken: z.string().min(1).max(2048).regex(/^\S+$/) })
        .strict()
        .parse(req.body);
      const r = await authClient().auth.refreshSession({
        refresh_token: b.refreshToken,
      });
      if (r.error || !r.data.session)
        throw new ApiError(401, "INVALID_SESSION", "Sign in required.");
      await identify(pool, "Bearer " + r.data.session.access_token, false);
      res.json({
        accessToken: r.data.session.access_token,
        refreshToken: r.data.session.refresh_token,
      });
    }),
  );
  app.get(
    "/v1/:role/profile",
    route(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== actor.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const table = actor.role === "buyer" ? "buyer" : "supplier";
      const key = table + "_id";
      const { rows } = await pool.query(
        `select * from public.${table} where ${key}=$1`,
        [actor.id],
      );
      res.json({ ...rows[0], email: actor.email });
    }),
  );
  app.use(
    "/v1",
    contractAliases,
    supplierRegistrationRouter(pool),
    accountSecurityRouter(pool),
    accountsRouter(pool),
    settingsRouter(pool),
    featureContractsRouter(pool),
    marketplaceRouter(pool),
    checkoutRouter(pool),
    filesRouter(pool),
    reportsRouter(pool),
    commerceRouter(pool),
  );
  app.use((_req, _res, next) =>
    next(new ApiError(404, "NOT_FOUND", "Route not found.")),
  );
  app.use(
    (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
      const pgCode = (error as { code?: string })?.code;
      const status =
        error instanceof ApiError
          ? error.status
          : error instanceof ZodError
            ? 422
            : pgCode === "23505"
              ? 409
              : pgCode === "23514" || pgCode === "23503" || pgCode === "22P02"
                ? 422
                : (error as { type?: string })?.type === "entity.too.large"
                  ? 413
                  : (error as { type?: string })?.type === "entity.parse.failed"
                    ? 400
                    : 500;
      res.status(status).json({
        error: {
          code:
            error instanceof ApiError
              ? error.code
              : error instanceof ZodError
                ? "VALIDATION_ERROR"
                : status === 409
                  ? "CONFLICT"
                  : status === 422
                    ? "CONSTRAINT_REJECTED"
                    : status === 413
                      ? "PAYLOAD_TOO_LARGE"
                      : status === 400
                        ? "INVALID_JSON"
                        : "INTERNAL_ERROR",
          message:
            error instanceof ApiError
              ? error.message
              : error instanceof ZodError
                ? "Check the submitted values."
                : "Request could not be completed.",
          requestId: res.locals.requestId,
        },
      });
    },
  );
  return app;
}
