import { describe, it, expect, beforeAll } from "vitest";
import { inspectFile } from "../src/services/files";
import { pageCursor, readCursor } from "../src/core/pagination";
describe("file boundaries", () => {
  it("accepts PNG banners and rejects PDF banners", () => {
    expect(inspectFile(Buffer.from([137,80,78,71,13,10,26,10]), "banner")).toBe("image/png");
    expect(() => inspectFile(Buffer.from("%PDF-1.7 test"), "banner")).toThrow();
    expect(() => inspectFile(Buffer.alloc(5242881), "banner")).toThrow();
  });
  it("checks signatures rather than claimed extensions", () => {
    expect(
      inspectFile(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), "report"),
    ).toBe("image/png");
    expect(() =>
      inspectFile(Buffer.from("<svg>script</svg>"), "report"),
    ).toThrow();
  });
  it("permits PDF only for business permits", () => {
    expect(inspectFile(Buffer.from("%PDF-1.7 test"), "permit")).toBe(
      "application/pdf",
    );
    expect(() =>
      inspectFile(Buffer.from("%PDF-1.7 test"), "product"),
    ).toThrow();
  });
  it("rejects over-limit report photos", () => {
    expect(() => inspectFile(Buffer.alloc(5242881), "report")).toThrow();
  });
});
describe("filter-bound pagination", () => {
  beforeAll(() => {
    process.env.CANVAS_CODE_SECRET = "TEST-ONLY-secret-32bytes-or-longer";
  });
  it("round trips and refuses a changed sort/filter context", () => {
    const c = pageCursor(30, "a");
    expect(readCursor(c, "a")).toBe(30);
    expect(() => readCursor(c, "b")).toThrow();
  });
  it("rejects tampered data", () => {
    const c = pageCursor(30, "a");
    expect(() => readCursor("x" + c, "a")).toThrow();
  });
});
