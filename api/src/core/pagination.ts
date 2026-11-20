import { createHmac, timingSafeEqual } from "node:crypto";
import { ApiError } from "./errors";
export function pageCursor(offset: number, filters: string) {
  const secret = process.env.CANVAS_CODE_SECRET;
  if (!secret)
    throw new ApiError(
      503,
      "CURSOR_CONFIGURATION",
      "Pagination is unavailable.",
    );
  const data = Buffer.from(JSON.stringify({ offset, filters })).toString(
    "base64url",
  );
  return (
    data + "." + createHmac("sha256", secret).update(data).digest("base64url")
  );
}
export function readCursor(value: string, filters: string) {
  try {
    const [data, mac, extra] = value.split(".");
    if (!data || !mac || extra !== undefined) throw Error();
    const secret = process.env.CANVAS_CODE_SECRET;
    if (!secret) throw Error();
    const digest = createHmac("sha256", secret).update(data).digest();
    const actual = Buffer.from(mac, "base64url");
    if (actual.length !== digest.length || !timingSafeEqual(actual, digest))
      throw Error();
    const b = JSON.parse(Buffer.from(data, "base64url").toString());
    if (
      b.filters !== filters ||
      !Number.isInteger(b.offset) ||
      b.offset < 0 ||
      b.offset > 10000
    )
      throw Error();
    return b.offset as number;
  } catch {
    throw new ApiError(
      422,
      "CURSOR_INVALID",
      "Use the cursor with its original filters and sort.",
    );
  }
}
