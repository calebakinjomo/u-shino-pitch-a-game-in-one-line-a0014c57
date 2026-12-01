// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
// Writes the chosen one-line game pitch to /output/entry.txt.
// No dependencies; runs on Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "PROFESSIONAL MOURNER: get paid to weep at strangers' funerals — until one corpse sits up and asks why you're crying.";

const OUT = "/output/entry.txt";

// Gate: the bounty requires a one-line pitch of 1–140 characters.
// Fail loudly before writing anything if the entry ever violates it.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error(
    `Entry gate failed: ${ENTRY.length} chars (must be 1–140, non-whitespace-only).`,
  );
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
// No trailing newline: the file holds exactly the 116-char / 118-byte entry,
// which also keeps the entry as small as possible for the byte-count tie-break.
writeFileSync(OUT, ENTRY, "utf8");
