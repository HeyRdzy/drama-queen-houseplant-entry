import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one line, in the plant's own voice.
// The neglect failed to kill it, so the plea inverts: the water goes to the
// plastic plant instead. 98 chars, inside the 140-char gate.
const line =
  "Forty-one days without water, and I'm still alive — water the plastic plant instead, it earned it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
