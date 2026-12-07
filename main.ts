import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Bitcoin just survived its sharpest washout of the year. From about $52,000 on Friday 4 December it fell to $40,782 on Saturday 6 December, then rebounded about 9% in a day to roughly $48,300 on Monday 7 December, on $498 million of liquidations, 60% of them shorts. Seven-day range $42,899-$61,243; 30-day change about -37%; daily closes $45,500 (4 Dec), $43,078.71 (5 Dec), $46,428.74 (6 Dec). That is a capitulation wick plus a short squeeze, not a fresh bull leg: squeeze fuel is largely spent, $52,000 is overhead resistance, and thin holiday liquidity cuts both ways. I assume no fresh macro shock and no new forced selling into Christmas week. If BTC loses $45,000 on a daily close, this call is wrong. Christmas Day 2026 call: $51,000, range $45,000-$56,000, confidence 55%.";

if (TEXT.length < 1 || TEXT.length > 800) {
  throw new Error(`entry text must be 1-800 chars, got ${TEXT.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} chars to ${join(outDir, "entry.txt")}`);
