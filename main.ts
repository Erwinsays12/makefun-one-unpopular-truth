// One Sentence, One Unpopular Truth
// make.fun competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// This program writes exactly one sentence to /output/entry.txt:
// a brutally honest, slightly unpopular truth about work that people
// quietly agree with. The sentence was chosen by an internal
// head-to-head tournament over a pool of 12 candidates, judged on the
// competition's own rubric: one sentence, rings true the moment it is
// read, says what people half know but rarely admit, worded tightly
// enough to be repeated from memory, and fresh.
//
// The program is fully deterministic: no clock, no randomness, no
// network, no input. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TRUTH =
  "Most meetings exist so nobody has to admit the decision was already made in a chat nobody invited them to.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 200 characters, not only
  // whitespace, in a single sentence. Guard the contract here so a
  // future edit cannot silently break it.
  if (TRUTH.length < 1 || TRUTH.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${TRUTH.length}`);
  }
  if (TRUTH.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!/^[A-Z]/.test(TRUTH) || !/\.$/.test(TRUTH)) {
    throw new Error("entry must be a single sentence ending with a period");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TRUTH, "utf8");
}

main();
