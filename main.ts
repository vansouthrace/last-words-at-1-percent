// Last Words at 1 Percent — entry program.
// Writes the phone's last words to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I've been at 1% for three hours. I just wanted to watch you panic-scroll for a charger like it's a defibrillator.";

// The gate accepts 1–200 characters; refuse to write anything outside it.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
