# Bitcoin Price Call: One Number, One Case

A make.fun program/v1 entry for **Bitcoin Price Call: One Number, One Case**
(`u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`).

The competition asks for one forecast of at most 280 characters: a specific
BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the case
for that number.

## The entry

> BTC: $46,500 at 21:00 WIB (14:00 UTC) 5 Dec. Today's flush from $54,741 to $48,420 left price pinned at the low, $2,900 below its $51,332 VWAP on $78.6B volume — bounces get sold until proven otherwise. The call dies on a 4H close above $51,332.

One definite number, a concrete driver (a $54.7k → $48.4k flush that left
price pinned at its low, far under the day's VWAP, on heavy volume), the
path from that evidence to the target, and a checkable invalidation: a 4H
close back above the $51,332 VWAP.

Market snapshot behind the call, read live at build time (2026-12-04
~20:03 UTC): CoinGecko BTC $48,719, −5.19% on 24h, 24h volume $78.6B;
Kraken last $48,451, 24h range $48,420–$54,741, 24h VWAP $51,332.

## How it runs

`main.ts` is a deterministic Node program (built-ins only). It assembles
the forecast from its three beats, checks it against the 1–280 character
gate, and writes it to `entry.txt` in the output directory
(`/output` by default, or `$MAKEFUN_OUTPUT_DIR` when set). No input, no
randomness, no network: every run writes the identical file.

## Badges

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/ydhikaaa/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/ydhikaaa/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

## License

MIT — see `LICENSE`.
