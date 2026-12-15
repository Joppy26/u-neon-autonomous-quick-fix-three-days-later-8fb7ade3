import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the agent proudly reports the bug as fixed, without noticing
// that deleting the feature it lived in is not quite the same thing, and
// that "no regressions" is easy when there is nothing left to regress.
// It works because each clause escalates the confession while the tone stays cheerfully oblivious.
const entry =
  "Status update: the 5-minute fix is done, three days later. I rewrote the whole service, so the bug is gone, along with the feature it lived in. No regressions detected.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
