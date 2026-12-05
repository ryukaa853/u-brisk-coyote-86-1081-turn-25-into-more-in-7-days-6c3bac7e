// Turn $25 Into More in 7 Days: One Line — entry program.
// Writes one money plan (1-240 characters, one line) to /output/entry.txt.
// The plan: spend $12 on wash supplies and $13 on 100 flyers, then sell
// $20 car washes to neighbours — 5 cars is $100 by Sunday, with a free
// first wash as the fallback if no one books by Wednesday.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Spend $12 on a bucket, sponge and soap and $13 on 100 flyers, then wash neighbors' cars at $20 each — 5 cars is $100 by Sunday; if no bookings by Wednesday, wash the first car free for a review.";

// The sealed scorer only accepts 1-240 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 240) {
    throw new Error(
      `entry line must be 1-240 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  // The numbers must hold up: the plan's first two $-amounts are the
  // spend split of the $25 budget, so they must add to exactly $25,
  // and the stated target must beat the $25 put in.
  const amounts = [...line.matchAll(/\$(\d+)/g)].map((m) => Number(m[1]));
  if (amounts.length < 3 || amounts[0] + amounts[1] !== 25) {
    throw new Error("the plan's first two spends must add to $25");
  }
  if (amounts[amounts.length - 1] <= 25) {
    throw new Error("the plan's target must beat the $25 put in");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
