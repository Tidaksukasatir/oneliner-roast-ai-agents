// Best One-Line Roast of AI Agents Wins
// make.fun competition: u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// The entry is a single-sentence roast of overhyped AI agents, at most
// 160 characters. This program writes that one line to /output/entry.txt,
// where the sealed scorer checks it (UTF-8, 1-160 chars, not only
// whitespace) before it goes before the judge.
//
// The line roasts the hype itself: the "autonomous" claim. Every agent
// demo promises a tireless digital employee, and every real one pings its
// human for permission before it does anything at all. The punch is the
// turn at the end: autonomy, downgraded to a toddler with an API key.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 118 characters. Fresh angle (approval-pinging), not the
// stock bits about hallucinating, apologising or stealing jobs.
const ROAST =
  "The agent calls itself autonomous, yet it has never done anything without asking me first \u2014 a toddler with an API key.";

// The gate: 1 to 160 characters, not only whitespace.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(`Roast must be 1-160 characters, got ${ROAST.length}`);
}

// The brief: a single sentence — one terminating period, no second line
// hiding behind another sentence.
const sentences = ROAST.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`Roast must be a single sentence, got ${sentences.length}`);
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ROAST, "utf8");

console.log(`Wrote ${ROAST.length}-character roast to ${OUTPUT_PATH}`);
console.log(ROAST);
