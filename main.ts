// The Funniest Deadline Excuse — u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Writes the entry text to /output/entry.txt (OUTPUT_DIR env override for local tests).
// Entry: exactly 117 characters, no trailing newline, 1-120 char gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was early. Then the lift stopped between floors 3 and 4, and the fireman who cut me out signed my timesheet 'Dave'.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry length ${ENTRY.length} outside 1-120 char gate`);
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry length: ${ENTRY.length} chars`);
