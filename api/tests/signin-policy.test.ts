import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import { codeDigest } from "../src/core/crypto";
import { verify } from "../src/services/challenges";

vi.mock("../src/core/db", () => ({
  transaction: async (pool: unknown, run: (pool: unknown) => unknown) => run(pool),
}));

const secret = "test-signin-policy-secret-at-least-32-bytes";
beforeEach(() => { vi.stubEnv("CANVAS_CODE_SECRET", secret); });
afterEach(() => { vi.unstubAllEnvs(); });

function fixture(failures: number, remember: boolean, cooling = false) {
  const query = vi.fn(async (sql: string, _params?: unknown[]) => {
    if (sql.includes("cooldown_until>")) return { rows: [], rowCount: cooling ? 1 : 0 };
    if (sql.includes("as unexpired")) return { rows: [{
      purpose: "login", unexpired: true, consumed_at: null, invalidated_at: null,
      delivered_at: new Date(), attempts: 0, context: { remember },
      digest: codeDigest(secret, "challenge", "123456"),
    }], rowCount: 1 };
    if (sql.includes("as failures")) return { rows: [{ failures }], rowCount: 1 };
    return { rows: [{ session_id: "session" }], rowCount: 1 };
  });
  return { query, pool: { query } as unknown as Pool };
}

it("places the fifth account failure into cooldown after a replacement code", async () => {
  const { pool, query } = fixture(4, true);
  await expect(verify(pool, "user", "session", "challenge", "000000"))
    .rejects.toMatchObject({ code: "INVALID_CODE" });
  expect(query.mock.calls.find(([sql]) => sql.includes("set attempts="))?.[1])
    .toEqual(["challenge", 4]);
  expect(query.mock.calls.some(([sql]) => sql.includes("set verified_at="))).toBe(false);
});

it("rejects a correct replacement code during account cooldown", async () => {
  const { pool, query } = fixture(0, true, true);
  await expect(verify(pool, "user", "session", "challenge", "123456"))
    .rejects.toMatchObject({ code: "INVALID_CODE" });
  expect(query.mock.calls.some(([sql]) => sql.includes("set verified_at="))).toBe(false);
});

it.each([true, false])("grants the selected lifetime only after verification, remember=%s", async remember => {
  const { pool, query } = fixture(0, remember);
  await expect(verify(pool, "user", "session", "challenge", "123456"))
    .resolves.toEqual({ verified: true });
  expect(query.mock.calls.find(([sql]) => sql.includes("set verified_at="))?.[1])
    .toEqual(["session", "user", remember]);
});
