import { mkdirSync, writeFileSync } from "node:fs";

// Christmas Day Bitcoin Call: a tight, evidence-first BTC outlook.
// The text below is the whole entry: written once, emitted byte-identical
// on every run. Figures checked 7 Dec 2026 (CoinGecko/Binance/Reuters/Farside).
const ENTRY = `Bitcoin trades near $47,000 on 7 December, rebounding from a $40,953 weekend low - its lowest since January 2024 - after fears that AI advances could crack encryption triggered the sell-off. US spot ETFs bled $1.38bn in December's first four sessions (November: -$5.78bn, the worst month on record), IBIT alone -$1.13bn; yet 2 December drew +$190m, ending a 10-session outflow streak, and buyers stepped in at $41k. With post-halving supply fixed near 450 BTC a day and year-end tax-loss selling fading, this looks more like capitulation than a structural break. Call: $54,000 on Christmas Day 2026, range $46,000-$60,000, confidence 55%. Wrong if BTC closes below $41,000, or December ETF outflows pass $3bn.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
