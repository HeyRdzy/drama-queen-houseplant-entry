import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one line, in the plant's own voice.
// Revision: the plant is DEAD (compost), not "still alive" — no escape for
// the owner. The plastic plant wins for a concrete reason: it outlasted the
// real one by doing nothing. 103 chars, inside the 140-char gate.
const line =
  "Forty-one days without water, and I'm compost. Water the plastic plant — it outlasted me doing nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
