// The Funniest Lazy One-Liner — make.fun entry
// Writes a single lazy one-liner to /output/entry.txt.
// Deterministic: no randomness, no timestamps, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I bought a standing desk so I could work standing up, then hired someone to stand at it for me.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
