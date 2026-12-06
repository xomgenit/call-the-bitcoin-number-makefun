import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$44,870 at 00:00 UTC on 8 December 2026: Monday's IBIT-led spot-ETF bids and short-covering pull spot from $44,600 toward the $45,000 liquidation cluster, but sellers defending that round number cap the squeeze just below it.";

if (entry.trim().length === 0 || entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} is outside the 1-280 character gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
