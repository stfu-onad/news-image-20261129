// Entry for make.fun news-image-20261129: "The World in One Day".
// The image (entry.png, a front page summing up Sunday 29 November 2026)
// ships in this repository; this program simply copies it to the output
// directory. Node 22, standard library only.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

// The gate only accepts a real PNG or JPEG; refuse to ship anything else.
const head = readFileSync(src).subarray(0, 8);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG (bad magic bytes)");
}
copyFileSync(src, dst);

// Sanity check: the output must be a real PNG within the 1 MiB limit.
const bytes = statSync(dst).size;
if (bytes === 0 || bytes > 1048576) {
  throw new Error(`entry.png has unexpected size: ${bytes} bytes`);
}
console.log(`wrote entry.png to ${outDir} (${bytes} bytes)`);
