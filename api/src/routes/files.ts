import express, { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { actorFor, wrap } from "../core/http";
import { upload, signed } from "../services/files";
import { ApiError } from "../core/errors";
export function filesRouter(pool: Pool) {
  const r = Router();
  // Register the static access endpoint before the upload parameter route.
  r.post(
    "/files/access",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      const b = z
        .object({
          path: z.string().min(1).max(255),
          kind: z.enum(["permit", "report", "product", "logo", "banner"]),
        })
        .strict()
        .parse(req.body);
      res.json(await signed(pool, a.id, b.path, b.kind));
    }),
  );
  r.post(
    "/files/:kind",
    express.raw({ type: "application/octet-stream", limit: "10mb" }),
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      const kind = z
        .enum(["permit", "report", "product", "logo", "banner"])
        .parse(req.params.kind);
      if (
        (kind === "report" && a.role !== "buyer") ||
        (kind !== "report" && a.role !== "supplier")
      )
        throw new ApiError(403, "ROLE_DENIED", "Upload access denied.");
      if (!Buffer.isBuffer(req.body))
        throw new ApiError(
          422,
          "BINARY_REQUIRED",
          "Send the file as application/octet-stream.",
        );
      const file = await upload(req.body, kind, `${a.role}/${a.id}`);
      await pool.query(
        "insert into canvas_private.uploads(owner_id,kind,bucket,path,mime,bytes) values($1,$2,$3,$4,$5,$6)",
        [a.id, kind, file.bucket, file.path, file.mime, file.bytes],
      );
      res.status(201).json(file);
    }),
  );
  return r;
}
