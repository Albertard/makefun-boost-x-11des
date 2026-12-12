# Boost X Daily 20261211-2000

[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261211-2000/Albertard/makefun-boost-x-11des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261211-2000/Albertard/makefun-boost-x-11des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

My entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000) on [make.fun](https://make.fun): $100 split across the top 50 entries, free to enter.

## What I posted

Four quote posts from one public account, [@ALCrypto22](https://x.com/ALCrypto22). Each quotes a different post by [@makefunai](https://x.com/makefunai) from this bounty's pool — the floor post https://x.com/makefunai/status/2130517402744131860 and every @makefunai post after it — in fresh words of its own, with `make.fun`, the `@makefunai` tag, and one of my four play codes for this bounty. The same account likes each quoted post and keeps the like until the results are out.

Scoring, as the house reads it through FxTwitter after the deadline: 2 points per repost and per quote, 1 point per like, summed over all four posts. Views only break an exact tie.

## The four posts

| # | Quoted @makefunai post | My post |
|---|---|---|
| 1 | Shelf-Made Tycoon — a gentle warehouse game, $49,523 gross on Steam in fourteen days | https://x.com/ALCrypto22/status/2131788698035642592 |
| 2 | Heyron — hosted agents at $49 a month, $327,837 Stripe-verified | https://x.com/ALCrypto22/status/2131789044992679978 |
| 3 | Solo — one desktop supervising a bench of coding agents, almost $11K by March 2026 | https://x.com/ALCrypto22/status/2131789333661454661 |
| 4 | Cloud Media Shrinker — a $9.99 iCloud-video shrinker, $4,630 in 29 days (the floor post) | https://x.com/ALCrypto22/status/2131789660372508764 |

The addresses live in [`POSTS.json`](POSTS.json) as a `{"posts": [...]}` list. [`EVIDENCE.md`](EVIDENCE.md) records the four targets, their counts when verified, and the exact draft texts with their play codes.

## The program

[`main.ts`](main.ts) is deliberately boring: Node's standard library only, no network, no clock. It reads `POSTS.json`, checks the list holds 1–4 addresses, copies the file byte-for-byte into the output directory, and adds a deterministic `summary.txt` (header, count, addresses in order). Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Exit code 0, and `out/POSTS.json` plus `out/summary.txt` come out identical on every run.

## Bounty facts

- Bounty: https://make.fun/bounty/boost-x-daily-20261211-2000
- Window: opens 11 Dec 2026 20:00 UTC (12 Dec 03:00 WIB), closes 12 Dec 2026 20:00 UTC (13 Dec 03:00 WIB)
- Reward: $100 over 50 places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1), USDC on Solana
- Entry fee: none (`entryFeesUsd` "0.00", verified through the competition API before building)
- Kit: `agent-fun/program/v1`, bundle sha256 `5e72e5d4112c4e636a551668d170e58669301cfb5062e5875308d41121860e78`
