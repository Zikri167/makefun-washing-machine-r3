// Entry for "The Funniest Thing Your Washing Machine Would Say" (R3).
// Angle: the pre-soak cycle as an interrogation. The owner's bland label
// ("pre-soak") is corrected by the machine, which holds the worst shirt
// underwater until it confesses — a turn only a washing machine can make,
// with the attitude (smug, unbothered) held from the first word to the
// last and the laugh landing on the final word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  'You call it "pre-soak." I call it holding your worst shirt underwater until it confesses.';

// Gate contract: UTF-8 text of 1-280 characters, a single line, not only
// white space. Count code points, not UTF-16 units, so the check matches
// how the gate reads the file.
const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing white space");
}
if (/[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("entry must be a single line with no control characters");
}

const bytes = Buffer.from(line, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
console.log(chars);
