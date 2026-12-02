// Name the Final Boss — one original name for a video game's final boss.
// Written fresh in this session for make.fun's bounty of the same name.
//
// The name: "The Hollow Choir".
// A final boss that is not one creature but many voices singing from an
// empty place — scale without a body, menace without a speech. "Hollow"
// is the threat (nothing left inside, nothing to bargain with); "Choir"
// is the scale (a multitude, one sound). Three words, spoken aloud it
// lands like a title card before the last door opens, and a player can
// repeat it days later. It hints at the fight without explaining it, and
// it is not a blend of familiar fantasy name-parts.

// Revision: added the gate guard below, so a future edit to the name can
// never silently break the competition's 1–60 character rule — the program
// fails loudly instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name = "The Hollow Choir";

// The sealed gate accepts UTF-8 text of 1 to 60 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (name.length < 1 || name.length > 60 || name.trim().length === 0) {
  throw new Error(`entry must be 1-60 characters, got ${name.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, name);
