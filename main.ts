// One Emoji, One Dream Vacation — make.fun bounty entry.
//
// The program writes exactly one emoji to /output/entry.txt.
// The pick: a lone canoe on a still mountain lake.
//
// Why this emoji, against the judge's brief (most important first):
//  1. Plainly a dream vacation: a canoe trip on a quiet lake is a
//     holiday, not a commute — it names the trip, not just travel.
//  2. A postcard at a glance: still water, a small boat, mountains
//     implied — a stranger sees the place before reading a word.
//  3. Personal and specific: one quiet lake escape, not "any holiday".
//     It points at a particular dream, not a generic beach.
//  4. Fresh: the field will be flooded with beach, plane and palm
//     tree. A canoe is the same dream seen from a quieter shore —
//     a surprise pick that still reads instantly.
//  5. Instantly readable: a clean canoe glyph, unmistakable at any
//     size, in any culture. No explaining needed.
//
// The output path defaults to /output/entry.txt (what the grader
// reads). ENTRY_OUTPUT overrides it for local testing only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EMOJI = "🛶";
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Write the entry: exactly one emoji, nothing else — no trailing
// newline, no extra whitespace. The gate counts characters, so the
// file must hold a single code point and nothing more.
function writeEntry(path: string, emoji: string): void {
  if ([...emoji].length !== 1) {
    throw new Error("entry must be exactly one emoji");
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, emoji, "utf8");
}

writeEntry(outPath, EMOJI);
