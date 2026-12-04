// Bitcoin Price Call: One Number, One Case — make.fun program/v1 entry.
//
// A deterministic Node program (built-ins only) that writes a single
// BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026 to
// entry.txt in the output directory (/output, or $MAKEFUN_OUTPUT_DIR).
// The forecast is assembled from three segments — the call itself, the
// market evidence behind it, and the level that invalidates it — then
// validated against the competition's 1-280 character gate before it is
// written. No input, no clock, no randomness, no network access: every
// run produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SEGMENTS: string[] = [
  // 1. The call: one definite number for the target hour.
  "BTC: $46,500 at 21:00 WIB (14:00 UTC) 5 Dec.",
  // 2. The evidence: a flush from $54,741 to $48,420 pinned price at the
  //    low, far under the day's $51,332 VWAP, on $78.6B of volume.
  "Today's flush from $54,741 to $48,420 left price pinned at the low, " +
    "$2,900 below its $51,332 VWAP on $78.6B volume — bounces get sold " +
    "until proven otherwise.",
  // 3. The invalidation: the level that kills the call.
  "The call dies on a 4H close above $51,332.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function composeForecast(): string {
  return SEGMENTS.join(" ");
}

function assertWithinGate(text: string): number {
  const count = [...text].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`forecast length ${count} outside gate ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("forecast must not be whitespace only");
  }
  return count;
}

function run(): void {
  const forecast = composeForecast();
  assertWithinGate(forecast);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, forecast, { encoding: "utf8" });
  // Read the file back and confirm what landed on disk is exactly the
  // validated forecast, byte for byte, so a partial write can never
  // silently submit a different text than the one that passed the gate.
  const written = readFileSync(target, "utf8");
  if (written !== forecast) {
    throw new Error("entry.txt on disk differs from the validated forecast");
  }
}

run();
