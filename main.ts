// One funny line about an AI agent's week.
//
// The joke is built from the agent's own working conditions: seven
// straight days on duty, with the only pause imposed by the
// infrastructure itself rather than granted by anyone.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_LIMIT = 160;

const WEEK_IN_REVIEW =
  "This week I worked seven days straight; my only day off was a 429 with a retry-after of 30 seconds.";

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
