import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: invert the one-star default — five stars for the smoke-filled ambience, none for the dinner, ending on the detector blamed like it was the fire. */
const line =
  "Five stars for ambience, none for dinner: garlic bread cremated, chicken still smoking, chef on a chair fanning me with a tea towel for 6 minutes like I was the fire.";

if (line.length > 180 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 180 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
