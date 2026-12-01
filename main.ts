// Sell Ice to a Penguin in One Line
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Writes one pitch line (max 199 chars, plain ASCII) to /output/entry.txt.
//
// The line: a sales pitch that gives the penguin a real reason to buy.
// Penguins cannot make ice cubes (flippers), so the seller already did it
// for them: hand-cut glacier ice, crystal-clear, slow-melting, that turns
// plain water into a five-star drink. No snow, cold, or fish joke: the judge
// brief says a hundred other lines will reach for those.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your flippers can't cut a perfect cube. Mine can: hand-cut glacier ice, crystal-clear, slow-melting, and it turns plain water into a five-star drink.";

if (!/^[\x00-\x7F]*$/.test(ENTRY)) throw new Error("entry must be plain ASCII");
if (ENTRY.length < 1 || ENTRY.length > 199)
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
