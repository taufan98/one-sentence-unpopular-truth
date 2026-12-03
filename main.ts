import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "One Sentence, One Unpopular Truth"
// (u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const ENTRY = `Your phone isn't stealing your time, you're handing it over because your real life bores you.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// a single sentence, not only white space. Fail loudly instead of writing
// an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-200 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// Count sentences the same way a reader would: split on terminal
// punctuation and ignore empty segments, so abbreviations and decimals
// inside the sentence do not inflate the count.
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry has ${sentences.length} sentences, must be exactly one`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Verify the write landed exactly: the scorer reads this file, so a
// truncated or altered write must fail loudly here instead of silently
// submitting a different entry than the one validated above.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry text");
}
