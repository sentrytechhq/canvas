import { ApiError } from "./errors";
export function cents(input: unknown): bigint {
  if (typeof input !== "string" || !/^\d{1,14}(\.\d{1,2})?$/.test(input))
    throw new ApiError(
      422,
      "INVALID_MONEY",
      "Use a nonnegative decimal string with at most two fractional digits.",
    );
  const [whole, fraction = ""] = input.split(".");
  return BigInt(whole!) * 100n + BigInt(fraction.padEnd(2, "0"));
}
export function decimal(value: bigint): string {
  if (value < 0n)
    throw new ApiError(422, "NEGATIVE_MONEY", "Amount cannot be negative.");
  return `${value / 100n}.${(value % 100n).toString().padStart(2, "0")}`;
}
export function validateCash(
  received: unknown,
  change: unknown,
  due: unknown,
): void {
  if (cents(received) - cents(change) !== cents(due) || cents(due) <= 0n)
    throw new ApiError(
      422,
      "CASH_MISMATCH",
      "Retained cash must equal the amount due.",
    );
}
