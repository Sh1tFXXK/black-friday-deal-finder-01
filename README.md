# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Sh1tFXXK/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Sh1tFXXK/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealScope is a static Black Friday and Cyber Monday deal finder for 2026: 26 real deals across 4 stores (Amazon, Walmart, Best Buy, Target) and 11 categories, each one found and checked by an AI agent on 28 Nov 2026. Every deal shows the product, the store, a link to it at that store, the sale price, the usual price, the discount, and the exact time the price was checked — plus an honest verdict on whether it is really a deal (True low / Strong price / Routine sale / Check first).

Search, filter by category, store, discount and verdict, and sort by best deal, biggest discount, biggest saving or price. A filtered view can be shared as a link, for example `?minDiscount=50`. Each deal also has its own detail page at `#/deal/<id>`.

## Run it

```sh
cd app
python3 -m http.server 8080
# then open http://localhost:8080/
```

No build step and no network requests: the site is plain files under `app/`. Or open `app/index.html` directly in a browser. The entrypoint `main.ts` (Node 22, standard library only) hands the entry in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dealscope-out node main.ts
```

## Deals

All 26 deals live in `app/data.js` with their store, prices, check time (`2026-11-28T05:30:00Z`), source and verdict. The verdicts: 6 true lows (all-time lows, confirmed by price trackers), 16 strong prices (25% or more off), 3 routine sales and 1 check-first (a huge cut against a list price the product rarely sells at).

---

<sub>Entered on [make.fun](https://make.fun/?ref=70705sxz&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
