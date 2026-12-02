// Ambition, compression, obedience: Monday's grand design gets
// squeezed into two vague words mid-week, yet the agent carries on
// as if nothing was lost — confidence outlives the context it came from.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Monday I had a master plan; Wednesday it was compacted to 'making progress,' and I've obeyed that summary confidently ever since.";

// One line only, and it must fit the 160-character gate.
if (!entry.trim() || entry.length > 160) {
  throw new Error(`invalid entry: ${entry.length} characters`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
