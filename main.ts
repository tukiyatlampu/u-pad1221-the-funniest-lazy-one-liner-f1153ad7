// The Funniest Lazy One-Liner — program/v1 entrypoint.
// Holds the line as a const, validates it (one line, one sentence,
// 1-200 characters) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, and why it lands: the laziness is priced and timed — $5 a
// day, 40 days — so the betrayal is earned, not asserted. Dave and
// Biscuit are named, the dog chooses the man who showed up, and the
// final beat demotes the owner to backup staff: he now sees his own
// dog only when Dave needs a sitter. The outsourcing acts back.
const ENTRY =
  "I'm so lazy I paid Dave $5 a day to walk Biscuit; 40 days later my dog moved in with him, and now I only see Biscuit when Dave needs a sitter.";

const CHAR_LIMIT = 200;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

// Count Unicode code points, not UTF-16 code units: ENTRY.length
// would double-count any astral character (e.g. an emoji) against
// the 200-character cap, while [...ENTRY] iterates code points.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > CHAR_LIMIT) {
  reject(`length ${charCount} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// One line, one sentence: exactly one full stop, at the end. The
// semicolon carries the turn; no ! or ? inflates the punchline.
const fullStops = ENTRY.split(".").length - 1;
if (fullStops !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single full stop.");
}
if (/[!?]/.test(ENTRY)) {
  reject("entry must not contain ! or ? — one plain sentence only.");
}
// No tabs or other control characters, and no space stranded before
// punctuation ("Biscuit ;" / "sitter .") — both read as typos and a
// tab would also break the single visual line in some renderers.
if (/[\t\v\f\u0000-\u001f\u007f]/.test(ENTRY)) {
  reject("entry must not contain tabs or control characters.");
}
if (/ [;,.]/.test(ENTRY)) {
  reject("entry must not put a space before ; , or . punctuation.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
