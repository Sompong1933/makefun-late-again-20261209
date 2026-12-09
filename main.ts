// Late Again: The One-Line Excuse-Off
// Writes one funny, specific, plausible excuse for arriving late
// to /output/entry.txt (one sentence, under 140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

// Weird, specific, and (just about) believable: no traffic, no alarm clock,
// no dog eating anything. A parrot that learned the doorbell is the kind of
// thing that only happens to one person, once — which is exactly why it is
// funny to hear as an excuse.
const EXCUSE =
  "Sorry I'm late — my neighbour's parrot learned my doorbell and kept ringing it, so I answered the door four times for nobody.";

mkdirSync("/output", { recursive: true });

// Gate: the entry must be 1–140 characters. Fail loudly rather than
// submitting an over-long line that the scorer would mark invalid.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`Excuse is ${EXCUSE.length} chars, must be 1–140.`);
}
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
