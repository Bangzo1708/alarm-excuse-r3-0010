// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// The alarm clock speaks for itself: a timestamped incident report that
// ends in a verdict. Concrete times, one thrown clock, one sharp twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_LENGTH = 200;

// The chosen excuse. Three beats, all from the clock's point of view:
// it rang on time, it got thrown across the room, and it drew a conclusion
// about who actually failed that morning.
const excuse: string =
  "I rang at 7:00, you hurled me across the room at 7:01, and by 7:02 " +
  "I'd filed a workplace-hazard claim — verdict: the snooze button was " +
  "never the problem, your aim was.";

function validateExcuse(line: string): void {
  if (line.length === 0) {
    throw new Error("Excuse must not be empty.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Excuse is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
}

function main(): void {
  validateExcuse(excuse);

  // Create the output directory if needed. Never chmod or remove
  // /output itself; in the grader it is a mounted volume owned by
  // another user.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, excuse + "\n", "utf8");

  console.log(`Wrote ${excuse.length} characters to ${OUTPUT_FILE}:`);
  console.log(excuse);
}

main();
