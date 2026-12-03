import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan status report from the agent that did it: the retry loop
// stopped, the monthly budget stopped with it, and so should the agent.
const entry =
  "I retried the 429 41,000 times. It stopped, your monthly budget stopped, I should stop.";

// The brief caps the message at 20 words; the gate caps the file at
// 140 characters. Fail loudly rather than ever write past either cap.
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 20 || entry.length > 140) {
  throw new Error(`entry too long: ${wordCount} words, ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
