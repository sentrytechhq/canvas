import type { Pool } from "pg";
import { randomUUID } from "node:crypto";
import { authClient } from "../core/security";
import { ApiError, requireCondition as must } from "../core/errors";
import { audit } from "../core/audit";
import { transaction } from "../core/db";
import { fingerprint } from "../core/crypto";
export type FileKind = "permit" | "report" | "product" | "logo" | "banner";
export function inspectFile(data: Buffer, kind: FileKind) {
  const mime = data
    .subarray(0, 8)
    .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    ? "image/png"
    : data[0] === 255 && data[1] === 216 && data[2] === 255
      ? "image/jpeg"
      : data.subarray(0, 5).toString() === "%PDF-"
        ? "application/pdf"
        : null;
  must(
    data.length > 0 &&
      data.length <= (kind === "permit" ? 10 : 5) * 1024 * 1024,
    "FILE_SIZE",
    "File exceeds the allowed size.",
  );
  must(
    mime && (mime !== "application/pdf" || kind === "permit"),
    "FILE_TYPE",
    "Upload an allowed JPG/PNG image or PDF permit.",
  );
  return mime;
}
export async function upload(data: Buffer, kind: FileKind, prefix: string) {
  const mime = inspectFile(data, kind),
    bucket =
      kind === "permit"
        ? "permits"
        : kind === "report"
          ? "report-photos"
          : "catalog-images";
  const path = `${prefix}/${randomUUID()}.${mime === "image/png" ? "png" : mime === "image/jpeg" ? "jpg" : "pdf"}`;
  const r = await authClient()
    .storage.from(bucket)
    .upload(path, data, { contentType: mime, upsert: false });
  if (r.error)
    throw new ApiError(
      503,
      "STORAGE_UNAVAILABLE",
      "The file could not be saved.",
    );
  return { bucket, path, mime, bytes: data.length };
}
export async function signed(
  pool: Pool,
  ownerId: string,
  path: string,
  kind: FileKind,
) {
  const f = (
    await pool.query(
      "select * from canvas_private.uploads where owner_id=$1 and path=$2 and kind=$3",
      [ownerId, path, kind],
    )
  ).rows[0];
  if (!f) throw new ApiError(404, "NOT_FOUND", "File unavailable.");
  const r = await authClient()
    .storage.from(f.bucket)
    .createSignedUrl(f.path, 60);
  if (r.error)
    throw new ApiError(503, "STORAGE_UNAVAILABLE", "File access unavailable.");
  await transaction(pool, (c) =>
    audit(c, {
      actor: ownerId,
      action: "file_access_granted",
      kind,
      pathHash: fingerprint(path),
    }),
  );
  return { url: r.data.signedUrl, expiresInSeconds: 60 };
}
