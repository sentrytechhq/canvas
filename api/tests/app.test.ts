import { it, expect } from "vitest";
import request from "supertest";
import type { Pool } from "pg";
import { createApp } from "../src/app";
const fake = {
  query: async () => ({ rows: [{ count: 1 }] }),
} as unknown as Pool;
it("preserves health without database access", async () => {
  const r = await request(createApp(fake)).get("/health");
  expect(r.status).toBe(200);
  expect(r.body).toEqual({ ok: true, service: "canvas-api", signInPolicy: "email-otp", searchVersion: "sea-v3" });
});
it("denies profile reads before a bearer identity", async () => {
  const r = await request(createApp(fake)).get("/v1/buyer/profile");
  expect(r.status).toBe(401);
  expect(r.body.error.code).toBe("AUTH_REQUIRED");
});
it("rejects malformed login before provider authentication", async () => {
  const r = await request(createApp(fake))
    .post("/v1/auth/login")
    .send({ email: "invalid" });
  expect(r.status).toBe(422);
});
it("shields unexpected middleware failures", async () => {
  const db = {
    query: async () => {
      throw Error("private SQL password");
    },
  } as unknown as Pool;
  const r = await request(createApp(db)).get("/v1/buyer/profile");
  expect(r.status).toBe(500);
  expect(JSON.stringify(r.body)).not.toContain("private SQL");
});
it("does not expose Testing Only routes in the normal application", async () => {
  const r = await request(createApp(fake))
    .post("/v1/testing/clock/advance")
    .send({ seconds: 3600 });
  expect(r.status).toBe(404);
});
it("keeps protected catalog aliases and checkout inaccessible without sign-in", async () => {
  for (const [method, path] of [
    ["get", "/v1/catalog/products"],
    ["get", "/v1/catalog/stores/00000000-0000-4000-8000-000000000001"],
    ["post", "/v1/buyer/checkout/quote"],
    ["get", "/v1/supplier/reports"],
  ]) {
    const agent = request(createApp(fake));
    const r =
      method === "get"
        ? await agent.get(path!)
        : await agent.post(path!).send({});
    expect(r.status).toBe(401);
  }
});
