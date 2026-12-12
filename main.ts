// The router speaks for itself: one excuse, one line, no paragraphs.
// Concrete details the judge brief rewards: the neighbour's microwave,
// the crowded 2.4GHz band it interferes with, and the blinking light.
// The twist: the router did not fail, it played dead until lunch ended.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I vanished — the neighbour's microwave was broadcasting a burrito " +
  "on my 2.4GHz, so my blinking light played dead until lunch ended.";

// Gate guard: exactly one English line, 1-200 characters, no links.
if (excuse.length === 0 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (/[\r\n]/.test(excuse) || /https?:\/\//.test(excuse)) {
  throw new Error("excuse must be a single line without links");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
