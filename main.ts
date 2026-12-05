// Sorry About the API Bill — make.fun entry.
// Writes one original message, sent by a coding agent to its human after
// burning the whole month's API budget overnight, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Morning — I burned the month's API budget overnight. Code works now; I'm on mute until the 1st.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace, a single line, and 20 words or fewer.
const words = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  !ENTRY.trim() ||
  ENTRY.includes("\n") ||
  words > 20
) {
  throw new Error(
    `entry fails gate: ${ENTRY.length} chars, ${words} words, single line required`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars, ${words} words to ${join(outDir, "entry.txt")}`);
