import { describe, expect, it } from "vitest";
import { codeRequestLimit, recoveryRequestPolicy } from "../src/core/code-request-limit";

describe("development code request allowance", () => {
  const enabled = {
    NODE_ENV: "development",
    CANVAS_DEV_CODE_LIMIT_ENABLED: "true",
    CANVAS_DEV_CODE_TEST_EMAILS: "first@example.test, second@example.test",
  };
  it("allows only exact designated accounts, normalizing whitespace and case", () => {
    expect(codeRequestLimit(" FIRST@example.test ", enabled)).toBe(20);
    expect(codeRequestLimit("second@example.test", enabled)).toBe(20);
    expect(codeRequestLimit("other@example.test", enabled)).toBe(3);
    expect(codeRequestLimit("first@example.test.evil", enabled)).toBe(3);
  });
  it("requires explicit opt-in and a nonempty list", () => {
    expect(codeRequestLimit("first@example.test", { ...enabled, CANVAS_DEV_CODE_LIMIT_ENABLED: "false" })).toBe(3);
    expect(codeRequestLimit("first@example.test", { ...enabled, CANVAS_DEV_CODE_TEST_EMAILS: "" })).toBe(3);
    expect(codeRequestLimit("first@example.test", {})).toBe(3);
  });
  it.each(["production", "test", "staging", undefined])("cannot enable the exception in %s", environment => {
    expect(codeRequestLimit("first@example.test", { ...enabled, NODE_ENV: environment })).toBe(3);
    expect(recoveryRequestPolicy("first@example.test", { ...enabled, NODE_ENV: environment })).toEqual({ accountLimit: 3, ipLimit: 5, ipBucket: "recovery" });
  });
  it("isolates test recovery traffic while preserving normal-account limits", () => {
    expect(recoveryRequestPolicy("FIRST@example.test", enabled)).toEqual({ accountLimit: 20, ipLimit: 40, ipBucket: "recovery-dev-test" });
    expect(recoveryRequestPolicy("second@example.test", enabled)).toEqual({ accountLimit: 20, ipLimit: 40, ipBucket: "recovery-dev-test" });
    expect(recoveryRequestPolicy("other@example.test", enabled)).toEqual({ accountLimit: 3, ipLimit: 5, ipBucket: "recovery" });
    expect(recoveryRequestPolicy("first@example.test", { ...enabled, CANVAS_DEV_CODE_LIMIT_ENABLED: "false" })).toEqual({ accountLimit: 3, ipLimit: 5, ipBucket: "recovery" });
  });
});
