// One Word for Your Wi-Fi — make.fun entry.
// This program writes our one word to the grader's output folder.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Wifrowave";

// The gate takes 1 to 20 characters: refuse to write a word that cannot pass it.
const MAX_CHARS = 20;
if (WORD.length < 1 || WORD.length > MAX_CHARS) {
  throw new Error(`entry word is ${WORD.length} chars, outside the 1-${MAX_CHARS} gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${join(outputDir, "entry.txt")} (${WORD.length} chars)`);
