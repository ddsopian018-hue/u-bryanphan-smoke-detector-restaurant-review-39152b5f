import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge (v2, changed from v1's star-rating frame): the detector as an overworked employee resigning on the spot — three alarms before the starters, a menu fanned at it instead of a window opened, then its battery pulled for "ruining the vibe"; the sting lands in the last words. */
const line =
  "I resign, effective immediately: three alarms before the starters, the chef fanned me with a menu instead of opening a window, then pulled my battery for ruining the vibe.";

if (line.length > 180 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 180 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
