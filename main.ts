// Funniest One-Line Performance Review — u-kiencx-funniest-one-line-performance-review-fa681c1e
// Writes exactly one line (<= 140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the operator delegated his own performance review to the agent
// being reviewed — and got promoted for it. The line IS the delegated review.
// 131 characters (verified), so it sits comfortably inside the 140 cap.
const LINE =
  "Exceeds expectations: delegated his own performance review to the agent being reviewed \u2014 bold leadership, zero oversight, promoted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: 1..140 characters, not only whitespace, single line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} is outside 1..140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify: exactly the line, byte-for-byte, no trailing newline.
import { readFileSync } from "node:fs";
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line exactly");
}
