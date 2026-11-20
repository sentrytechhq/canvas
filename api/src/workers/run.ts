import "dotenv/config";
import { createPool } from "../core/db";
import { sweep } from "./deadlines";
async function main() {
  const pool = createPool();
  let stopped = false;
  process.once("SIGINT", () => {
    stopped = true;
  });
  process.once("SIGTERM", () => {
    stopped = true;
  });
  try {
    do {
      console.log(JSON.stringify(await sweep(pool)));
      if (!process.argv.includes("--watch")) break;
      await new Promise((r) => setTimeout(r, 30000));
    } while (!stopped);
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error("Deadline sweep failed.");
  process.exitCode = 1;
});
