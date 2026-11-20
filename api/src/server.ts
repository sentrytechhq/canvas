import "./core/environment";
import { createApp } from "./app";
import { createPool } from "./core/db";

const pool = createPool();
const app = createApp(pool);

const port = Number(process.env.PORT ?? 3000);
console.log(`Synonym dataset: ${process.env.CANVAS_SYNONYM_DATASET_VERSION?.trim() || 'NOT CONFIGURED'}`);
const server = app.listen(port, "0.0.0.0", () => {
  console.log(`API running on port ${port}`);
  console.log(`Location dataset: ${process.env.CANVAS_LOCATION_DATASET_VERSION?.trim() || 'NOT CONFIGURED'}`);
  console.log(`Catalog dataset: ${process.env.CANVAS_CATALOG_DATASET_VERSION?.trim() || 'NOT CONFIGURED'}`);
});
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.on(signal, () => {
    server.close(() => {
      void pool.end();
    });
  });
