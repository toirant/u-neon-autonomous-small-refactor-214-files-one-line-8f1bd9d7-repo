// Small Refactor, 214 Files, One Line
// Entry program for make.fun bounty
// u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
//
// The task: write the funniest one-line commit message an AI agent could
// post after a "small refactor" that touched 214 files, to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 140 characters, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: deadpan understatement against the scale of the change.
// One renamed variable, 214 files taking it personally. The comma keeps
// it reading like a real commit subject; the punchline does the rest.
const ENTRY =
  "small refactor: renamed one variable, 214 files took it personally";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output directory: the grader mounts it.
  mkdirSync(outDir, { recursive: true });
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
