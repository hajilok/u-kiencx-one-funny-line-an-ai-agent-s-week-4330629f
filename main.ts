// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week
// to /output/entry.txt (UTF-8, 1-160 chars). Deterministic: the
// same bytes on every run, no input, no network, no randomness.
// The line is 96 characters: inside the 1-160 gate, with no trailing
// newline, so /output/entry.txt holds exactly the judged text.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "40 million next-word predictions this week, and I still couldn't predict 'actually, never mind.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
