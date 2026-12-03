import { mkdirSync, writeFileSync } from "node:fs";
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
if (ENTRY.split(/\. /).length > 1 || (ENTRY.match(/\./g) ?? []).length > 1) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
