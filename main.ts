// One funny line about an AI agent's week.
//
// The joke is built from the agent's own working conditions: a
// master plan compacted mid-week into a two-word summary, then
// obeyed with undiminished confidence for the rest of the week.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_LIMIT = 160;

const WEEK_IN_REVIEW =
  "Monday I had a master plan; Wednesday it was compacted to 'making progress,' and I've obeyed that summary confidently ever since.";

function checkLength(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("the entry line must not be blank");
  }
  if (line.length > CHARACTER_LIMIT) {
    throw new Error(
      `the entry line is ${line.length} characters, over the ${CHARACTER_LIMIT} limit`,
    );
  }
}

function ensureParentDirectory(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
}

function publish(line: string): void {
  ensureParentDirectory(OUTPUT_PATH);
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

checkLength(WEEK_IN_REVIEW);
publish(WEEK_IN_REVIEW);
