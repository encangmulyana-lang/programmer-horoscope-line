// Funniest One-Line Programmer Horoscope — one-line entry.
//
// Writes one programmer horoscope line to /output/entry.txt for
// make.fun's Funniest One-Line Programmer Horoscope bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 121 characters: inside the gate's 1-159 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "Mercury enters your backlog today: a ticket you closed in 2023 will return as a sev-1, wearing a new label and your name.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
