import {
  createHmac,
  randomInt,
  timingSafeEqual,
  createHash,
} from "node:crypto";
export const generateCode = (): string =>
  randomInt(0, 1_000_000).toString().padStart(6, "0");
export function codeDigest(
  secret: string,
  context: string,
  code: string,
): string {
  return createHmac("sha256", secret)
    .update(JSON.stringify([context, code]))
    .digest("hex");
}
export function matchesDigest(actual: string, expected: string): boolean {
  const a = Buffer.from(actual, "hex"),
    b = Buffer.from(expected, "hex");
  return a.length === 32 && b.length === 32 && timingSafeEqual(a, b);
}
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object")
    return `{${Object.keys(value)
      .sort()
      .map(
        (k) =>
          `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`,
      )
      .join(",")}}`;
  return JSON.stringify(value) ?? "null";
}
export const fingerprint = (v: unknown): string =>
  createHash("sha256").update(canonical(v)).digest("hex");
