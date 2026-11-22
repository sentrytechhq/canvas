import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import type { Request, Response, NextFunction } from "express";
import { createApp } from "../src/app";
import { checkRegistrationRole } from "../src/services/registration-role";
import { actorFor } from "../src/core/http";

const mocks = vi.hoisted(() => ({ signInWithPassword: vi.fn(), signOut: vi.fn(), issue: vi.fn(), identify: vi.fn() }));
vi.mock("../src/core/security", () => ({
  authClient: () => ({ auth: { signInWithPassword: mocks.signInWithPassword, admin: { signOut: mocks.signOut } } }),
  budget: vi.fn(), identify: mocks.identify,
}));
vi.mock("../src/services/challenges", () => ({ issue: mocks.issue, verify: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
  const token = `header.${Buffer.from(JSON.stringify({session_id: "session"})).toString("base64url")}.signature`;
  mocks.signInWithPassword.mockResolvedValue({data: {user: {id: "user"}, session: {access_token: token, refresh_token: "refresh"}}, error: null});
  mocks.signOut.mockResolvedValue({error: null});
  mocks.issue.mockResolvedValue({challengeId: "challenge", delivery: "sent"});
});
afterEach(() => vi.unstubAllEnvs());

function login(selected: unknown, registered: string, password = "Password123", remember = false) {
  const query = vi.fn(async (_sql: string, _params?: unknown[]) => ({rows: [{role: registered, email_verified: true}]}));
  const app = createApp({query} as unknown as Pool);
  const layer = app.router.stack.find((entry: {route?: {path?: string}}) => entry.route?.path === "/v1/auth/login");
  if (!layer?.route) throw new Error("Login route missing");
  const handler = layer.route.stack[0].handle;
  const result = new Promise<unknown>((resolve, reject) => {
    const response = {status: () => response, json: resolve};
    handler({body: {email: "tester@example.com", password, role: selected, remember}, ip: "test"} as Request,
      response as unknown as Response, reject as NextFunction);
  });
  return {result, query};
}

it.each(["buyer", "supplier"])("allows matching %s login through OTP", async role => {
  const {result} = login(role, role);
  await expect(result).resolves.toMatchObject({role, verificationRequired: true});
  expect(mocks.issue).toHaveBeenCalledWith(expect.anything(), "user", "session", "login", "tester@example.com", {remember: false});
  expect(mocks.signOut).not.toHaveBeenCalled();
});
it("keeps a remembered sign-in restricted until OTP verification", async () => {
  const {result, query} = login("buyer", "buyer", "Password123", true);
  await expect(result).resolves.toMatchObject({verificationRequired: true});
  expect(mocks.issue).toHaveBeenCalledWith(expect.anything(), "user", "session", "login", "tester@example.com", {remember: true});
  const insert = query.mock.calls.find(call => String(call[0]).includes("insert into canvas_private.verified_sessions"));
  expect(insert?.[0]).not.toContain("verified_at");
});
it.each([["buyer", "supplier"], ["supplier", "buyer"]])("rejects selected %s for registered %s before OTP", async (selected, registered) => {
  const {result, query} = login(selected, registered);
  await expect(result).rejects.toMatchObject({status: 403, code: "LOGIN_ROLE_MISMATCH"});
  expect(mocks.issue).not.toHaveBeenCalled();
  expect(query).toHaveBeenCalledTimes(1);
  expect(mocks.signOut).toHaveBeenCalledWith(expect.any(String), "local");
});
it("keeps incorrect credentials generic without looking up the role", async () => {
  mocks.signInWithPassword.mockResolvedValue({data: {session: null}, error: {message: "invalid"}});
  const {result, query} = login("supplier", "buyer");
  await expect(result).rejects.toMatchObject({status: 401, code: "INVALID_LOGIN"});
  expect(query).not.toHaveBeenCalled();
});
it.each([undefined, "seller", "admin"])("requires a valid selected role: %s", async role => {
  await expect(login(role, "buyer").result).rejects.toThrow();
  expect(mocks.signInWithPassword).not.toHaveBeenCalled();
});
it.each([["buyer", "supplier"], ["supplier", "buyer"]] as const)("blocks %s registration for an existing %s", async (selected, registered) => {
  const query = vi.fn(async () => ({rows: [{role: registered}]}));
  await expect(checkRegistrationRole({query} as unknown as Pool, "tester@example.com", selected))
    .rejects.toMatchObject({status: 409, code: "EMAIL_ROLE_CONFLICT"});
});
it.each(["buyer", "supplier"] as const)("preserves new accounts and %s retry recovery", async role => {
  for (const rows of [[], [{role}]]) {
    const query = vi.fn(async () => ({rows}));
    await expect(checkRegistrationRole({query} as unknown as Pool, "tester@example.com", role)).resolves.toBeUndefined();
  }
});
it.each([["buyer", "supplier"], ["supplier", "buyer"]] as const)("denies %s access to %s operations", async (registered, required) => {
  mocks.identify.mockResolvedValue({role: registered});
  await expect(actorFor({} as Pool, {headers: {}, method: "GET"} as Request, required))
    .rejects.toMatchObject({status: 403, code: "ROLE_DENIED"});
});
