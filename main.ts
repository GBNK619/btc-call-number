import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Bitcoin price call: a definite number plus one sentence of reasoning.
const line =
  "Bitcoin steadies at $44,000: the crash below $41,000 flushed leveraged longs, the bounce reclaimed $43,200, and weekend buyers keep bidding the dip above $42,000.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");

// Read back and confirm the file holds exactly the intended line.
const stored = readFileSync(targetFile, "utf8");
if (stored !== line) {
  console.error("entry.txt does not match the intended line");
  process.exit(1);
}
console.log(`wrote entry.txt (${line.length} chars)`);
