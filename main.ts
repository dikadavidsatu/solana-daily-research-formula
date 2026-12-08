// The Daily Solana Research Formula — make.fun entry
// SPDX-License-Identifier: MIT
//
// A practical AI workflow formula for automating daily Solana market
// research and alerting. This program writes the formula (1-600 chars)
// to /output/entry.txt, where the sealed scorer gates it and the
// quantitative-researcher judge compares it pairwise against the field.
//
// The formula itself — ordered daily steps, named sources/models/tools,
// real thresholds, alert routing + suppression, and failure handling:
//   06:00 UTC run; Birdeye + Helius + Solana RPC + LunarCrush +
//   DefiLlama in; GPT-5-mini scores 0-100 against 30d baselines;
//   alerts fire only on score>=70 with volume +50% and liquidity
//   >=$100k; Telegram P0 for score>=85, Discord digest otherwise;
//   24h dedupe, max 5/day; backoff on 429s, last-good data +
//   PagerDuty on missing feeds, $5/day cost cap, halt on corrupt RPC.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "DAILY SOL RESEARCH FORMULA (06:00 UTC, GitHub Actions): " +
  "1) PULL Birdeye price/volume, Helius webhooks + Solana RPC " +
  "(tx count, active wallets, new mints), LunarCrush sentiment, DefiLlama TVL. " +
  "2) SCORE GPT-5-mini 0-100/token from momentum, liquidity + sentiment " +
  "z-scores vs 30d baselines. " +
  "3) ALERT only if score>=70, 24h volume +50%, liquidity>=$100k. " +
  "4) ROUTE Telegram P0 if score>=85, Discord digest 18:00 UTC; " +
  "dedupe token+signal 24h, max 5/day. " +
  "5) GUARD Helius 429->3x backoff, missing feed->last-good + PagerDuty, " +
  "$5/day cap; quiet Sunday = weekly digest only. Halt on corrupt RPC.";

function main(): void {
  const text = FORMULA.trim();
  // The sealed gate requires UTF-8 text of 1-600 chars, not only whitespace.
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry.txt must be 1-600 chars, got ${text.length}`);
  }
  if (!text.trim()) throw new Error("entry.txt must not be only whitespace");
  for (const dir of ["/output", "./output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/entry.txt`, text, "utf8");
      console.log(`wrote ${dir}/entry.txt (${text.length} chars)`);
      return;
    } catch {
      // /output may not exist in a local run; fall through to ./output.
    }
  }
  throw new Error("could not write entry.txt to /output or ./output");
}

main();
