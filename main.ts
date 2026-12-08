// One Sentence That Fixes Coding Agents — writes the entry line to $OUTPUT_DIR/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- entry text (the judged artifact): one system-prompt line, 168 chars ---
const TEXT = "Before calling any function you did not read in this repo, grep the source for its exact name and signature, and state what you could not confirm before declaring done.";

// --- config ---
const outDir = process.env.OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
// --- validate: gate is 1-200 chars, not only whitespace, single line ---
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) throw new Error("entry line must be 1-200 characters");
  if (text.trim().length === 0) throw new Error("entry line must not be only whitespace");
  if (text.includes("\n")) throw new Error("entry line must be a single line");
}

// --- build: the artifact is exactly the entry line, no trailing newline ---
function build(): string {
  return TEXT;
}

// --- write: create the output dir if needed, overwrite entry.txt only ---
function write(text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

// --- verify: read back and require byte-identical content ---
function verify(text: string): void {
  const back = readFileSync(outPath, "utf8");
  if (back !== text) throw new Error("entry.txt does not match the entry line byte-for-byte");
}

const entry = build();
validate(entry);
write(entry);
verify(entry);
console.log(`wrote ${outPath} (${entry.length} chars)`);
