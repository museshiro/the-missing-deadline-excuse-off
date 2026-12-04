// The Missing Deadline Excuse-Off — entry program
// Writes the single-sentence excuse to /output/entry.txt and self-checks the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I retried the failing build with exponential backoff, so every attempt waited twice as long and the deadline quietly rescheduled itself to next quarter.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (wordCount(text) > 30) {
    throw new Error(`entry must be at most 30 words, got ${wordCount(text)}`);
  }
  // One sentence: exactly one sentence-terminating full stop, at the end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
}

selfCheck(LINE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
// Read back and confirm what landed on disk is exactly the gated line.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`Wrote ${OUT_FILE} (${LINE.length} chars, ${wordCount(LINE)} words)`);
