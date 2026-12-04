import "dotenv/config";
import { authClient } from "../src/core/security";
async function main() {
  if (
    new URL(process.env.SUPABASE_URL!).hostname !==
    "qxjmhxhavbjpgxuvolga.supabase.co"
  )
    throw Error("canvas-dev only.");
  const storage = authClient().storage;
  for (const [id, size, mimes, isPublic] of [
    [
      "permits",
      10485760,
      ["image/jpeg", "image/png", "application/pdf"],
      false,
    ],
    ["report-photos", 5242880, ["image/jpeg", "image/png"], false],
    ["catalog-images", 5242880, ["image/jpeg", "image/png"], true],
  ] as const) {
    const old = await storage.getBucket(id);
    if (old.error) throw Error("Expected bucket is unavailable.");
    const r = await storage.updateBucket(id, {
      public: isPublic,
      fileSizeLimit: size,
      allowedMimeTypes: [...mimes],
    });
    if (r.error) throw Error("Bucket limits could not be configured.");
    console.log(
      JSON.stringify({ bucket: id, private: !isPublic, maximumBytes: size }),
    );
  }
}
main().catch(() => {
  console.error("Storage configuration failed.");
  process.exitCode = 1;
});
