// One Sentence That Fixes Coding Agents — writes the entry line to $OUTPUT_DIR/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Before calling any function you did not read in this repo, grep the source for its exact name and signature, and state what you could not confirm before declaring done.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0 || TEXT.includes("\n")) {
  throw new Error("entry line must be 1-200 characters, non-whitespace, single line");
}
writeFileSync(outPath, TEXT, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== TEXT) throw new Error("entry.txt does not match the entry line byte-for-byte");
console.log(`wrote ${outPath} (${TEXT.length} chars)`);
