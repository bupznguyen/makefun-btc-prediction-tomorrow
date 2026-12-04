// make.fun entry: Bitcoin Prediction Price Tomorrow.
// Anchor: BTC ~$51,383 (CoinGecko, 24h -2.46%) / $51,436 (Coinbase spot),
// checked 2026-12-04 ~15:02 UTC. Target: daily close of 6 Dec 2026.
// Context: BTC sliding ~2.5% on the day with no bid stepping in;
// the tape points at a drift lower into the $50,000 round number.
// Writes the one-call text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin closes Dec 6 at $50,150. BTC is down 2.5% today to ~$51,400 with no bid stepping in, and a further slide at today's pace lands just above the $50,000 round number, the natural magnet for the move. A daily close above $52,500 invalidates the call.";

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, text, "utf8");
  chmodSync(file, 0o644);
  return file;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = writeEntry(outDir, CALL);
console.log(`wrote ${outFile} (${CALL.length} chars)`);
