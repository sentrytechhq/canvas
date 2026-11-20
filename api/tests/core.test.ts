import { describe, it, expect } from "vitest";
import { cents, decimal, validateCash } from "../src/core/money";
import { mobile, password, adult } from "../src/core/validation";
import { codeDigest, matchesDigest, fingerprint } from "../src/core/crypto";
describe("exact cash and currency", () => {
  it("handles cents without rounding", () =>
    expect(decimal(cents("0.10") + cents("0.20"))).toBe("0.30"));
  it("rejects fractions, exponent and negative input", () => {
    for (const x of ["1.001", "1e3", "-1"]) expect(() => cents(x)).toThrow();
  });
  it("requires exact retained cash", () => {
    expect(() => validateCash("5500.00", "150.00", "5350.00")).not.toThrow();
    expect(() => validateCash("5500", "149", "5350")).toThrow();
  });
});
describe("account boundaries", () => {
  it("normalizes supported mobile formats without accepting bare 639", () => {
    expect(mobile.parse("0917-123-4567")).toBe("+639171234567");
    expect(mobile.safeParse("639171234567").success).toBe(false);
  });
  it("accepts exactly 18 using Manila date and rejects future/invalid DOB", () => {
    const now = new Date("2026-11-17T16:00:00Z");
    expect(adult("2008-11-18", now)).toBe(true);
    expect(adult("2008-11-19", now)).toBe(false);
    expect(adult("2000-02-30", now)).toBe(false);
  });
  it("rejects multibyte bcrypt overflow without trimming spaces", () => {
    expect(password.safeParse("a1" + "界".repeat(24)).success).toBe(false);
    expect(password.parse(" Abcd123 ")).toBe(" Abcd123 ");
  });
});
describe("bound challenges and payloads", () => {
  it("isolates purpose/session and compares exact digests", () => {
    const a = codeDigest("test-secret", "session:login", "123456");
    expect(matchesDigest(a, a)).toBe(true);
    expect(
      matchesDigest(a, codeDigest("test-secret", "session:reset", "123456")),
    ).toBe(false);
    expect(matchesDigest("bad", a)).toBe(false);
  });
  it("canonicalizes object keys but preserves array order", () => {
    expect(fingerprint({ a: 1, b: 2 })).toBe(fingerprint({ b: 2, a: 1 }));
    expect(fingerprint([1, 2])).not.toBe(fingerprint([2, 1]));
  });
});
