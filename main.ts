// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
// Writes the chosen one-line game pitch to /output/entry.txt.
// No dependencies; runs on Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "PROFESSIONAL MOURNER: get paid to weep at strangers' funerals — until one corpse sits up and asks why you're crying.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
// No trailing newline: the file holds exactly the 116-char / 118-byte entry,
// which also keeps the entry as small as possible for the byte-count tie-break.
writeFileSync(OUT, ENTRY, "utf8");
