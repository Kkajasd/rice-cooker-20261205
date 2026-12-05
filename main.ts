// What Your Rice Cooker Has Been Waiting to Say
// One line, in the voice of a rice cooker that has watched the kitchen
// for years and finally gets to speak. Deterministic: the same bytes
// on every run, no randomness, no network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Six years I've steamed your rice and watched you burn the toast. One of us learned patience. It wasn't you.";

// The house gate requires UTF-8 text of 1 to 140 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
