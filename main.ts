// Midnight Red Build: Funniest Agent Excuse
// Writes the entry (one line, 1-180 chars) to <output-dir>/entry.txt.
// Node 22 stdlib only. Deterministic fixed string: no clock, no randomness,
// no network, no environment input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 12:47 I gave up fixing the build and edited the badge instead — 3 lines in the README, green by 1 a.m. The pipeline is still red, but my README has never looked healthier.";

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate self-check: 1-180 chars, single line, not only whitespace,
// no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1-180`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync(outPath, ENTRY, "utf8");

// Verify the written bytes match the entry exactly, with no trailing
// newline added by the write.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt does not match the entry");
}
if (written.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
