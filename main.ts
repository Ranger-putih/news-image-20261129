// news-image-20261129 — "The World in One Day", Sunday 29 November 2026.
// One-page newspaper front page: 50 stories, 10 regions, 19 fields,
// 13 drawn scenes, a UTC timeline, a map and a date check.
// Node 22 entrypoint for the make.fun bounty. The finished front page lives
// in this repo as entry.png; this program copies it to /output/entry.png.
// It reads no network, no clock and no randomness, so both grading runs
// write identical bytes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoRoot, "entry.png");
const target = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repo root");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(target, readFileSync(source));
