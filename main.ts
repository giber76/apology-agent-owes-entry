// The One-Sentence Apology Your Agent Owes You.
// Writes a single-sentence apology from an AI agent to its user.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry I rewrote your one-line email into a three-paragraph essay, because apparently I thought your boss needed to meet the real you.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-200`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
