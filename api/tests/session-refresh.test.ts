import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import type { Request, Response, NextFunction } from "express";
import { createApp } from "../src/app";
import { ApiError } from "../src/core/errors";

const provider = vi.hoisted(() => ({ refreshSession: vi.fn(), getUser: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ auth: provider }),
}));

// Invoke the actual route without opening a socket; provider/DB are controlled doubles.
function refresh(body: unknown, eligible = true) {
  const query = vi.fn(async () => ({ rows: eligible ? [{ role: "supplier", verified_at: new Date() }] : [] }));
  const app = createApp({ query } as unknown as Pool);
  const layer = app.router.stack.find((entry: { route?: { path?: string } }) => entry.route?.path === "/v1/auth/refresh");
  if (!layer?.route) throw new Error("Refresh route missing");
  const handler = layer.route.stack[0].handle;
  return new Promise<unknown>((resolve, reject) => {
    handler(
      { body } as Request,
      { json: resolve } as unknown as Response,
      reject as NextFunction,
    );
  });
}

describe("refresh session contract", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("SUPABASE_URL", "https://controlled.example.test");
    vi.stubEnv("SUPABASE_SECRET_KEY", "controlled-test-key");
    const access = `header.${Buffer.from(JSON.stringify({session_id: "00000000-0000-4000-8000-000000000001"})).toString("base64url")}.signature`;
    provider.refreshSession.mockResolvedValue({ data: { session: { access_token: access, refresh_token: "nextToken123" } }, error: null });
    provider.getUser.mockResolvedValue({ data: { user: { id: "controlled-user" } }, error: null });
  });
  afterEach(() => vi.unstubAllEnvs());
  it("accepts a 12-character provider token and verifies the resulting Canvas session", async () => {
    const result = await refresh({ refreshToken: "abcdefghijkl" });
    expect(provider.refreshSession).toHaveBeenCalledWith({ refresh_token: "abcdefghijkl" });
    expect(provider.getUser).toHaveBeenCalledOnce();
    expect(result).toMatchObject({ refreshToken: "nextToken123" });
  });
  it("rejects invalid provider tokens instead of issuing a session", async () => {
    provider.refreshSession.mockResolvedValue({ data: { session: null }, error: { message: "invalid token" } });
    await expect(refresh({ refreshToken: "invalidToken" })).rejects.toMatchObject({ status: 401, code: "INVALID_SESSION" });
    expect(provider.getUser).not.toHaveBeenCalled();
  });
  it("rejects an expired, revoked or missing Canvas session even after provider refresh", async () => {
    await expect(refresh({ refreshToken: "abcdefghijkl" }, false)).rejects.toBeInstanceOf(ApiError);
    await expect(refresh({ refreshToken: "abcdefghijkl" }, false)).rejects.toMatchObject({ status: 401, code: "VERIFICATION_REQUIRED" });
  });
  it.each([{}, {refreshToken: ""}, {refreshToken: "   "}, {refreshToken: "abc def"}, {refreshToken: 123}, {refreshToken: "x".repeat(2049)}, {refreshToken: "abcdefghijkl", extra: true}])("rejects malformed requests before contacting Auth: %j", async body => {
    await expect(refresh(body)).rejects.toThrow();
    expect(provider.refreshSession).not.toHaveBeenCalled();
  });
});
