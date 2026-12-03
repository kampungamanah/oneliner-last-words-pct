// Last Words at One Percent — make.fun one-liner entry.
//
// The program writes a single line to entry.txt: the last words of a
// phone battery at 1%, spoken to its owner just before the screen
// goes black. The line is plain UTF-8 text, one line, no trailing
// newline, so the gate scorer sees exactly the words and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery's farewell, in two beats: the goodbye, then the petty
// accusation. Kept as separate sentences so either half can be tuned
// without touching the other, and joined with a single space.
const FAREWELL = "Goodbye.";
const ACCUSATION =
  "The charger was right there. It was right there the whole time.";

const LINE = `${FAREWELL} ${ACCUSATION}`;

// The gate scorer accepts 1 to 200 characters; refuse to write a line
// that could never be judged instead of silently producing one.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
