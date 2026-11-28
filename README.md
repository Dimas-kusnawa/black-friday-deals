[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deals)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Dimas-kusnawa/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deals)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Dimas-kusnawa/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deals)
# DealHunt — Real Black Friday Deals, Checked 28 Nov 2026

A static deal finder of 23 real Black Friday / Cyber Monday deals, each price
found and checked by hand on 28 Nov 2026 at its store or in a deals source
naming the store. Every card shows the product, store, store link, sale price,
usual price, discount (computed from the two prices, so it always adds up),
check time, source, and an honest verdict — NEW LOW, STRONG PRICE or ROUTINE —
with one line of evidence.

## How it works

- **Search** the deals by product, store or category.
- **Filter** by category (chips), store, and minimum discount (20 / 40 / 50%).
- **Sort** by best deals first (verdict, then biggest discount), biggest % off,
  most dollars saved, or lowest / highest price.
- Filters and sort live in the URL (`?q=airpods&cat=Tech&min=40&sort=discount`),
  so any filtered view is shareable.
- Deal links open the store's own search for that exact product.

## Files

- `app/index.html` — page shell, header, filter bar, footer with the verdict key
- `app/style.css` — the whole look: dark sale header, price cards, phone layout
- `app/app.js` — state from the URL, rendering, filter/sort wiring
- `app/filters.js` — pure filter and sort rules (discount, saved amount, modes)
- `app/deals.js` — the 23 checked deals, with store, prices, source and verdict
- `main.ts` — copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` and
  writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
- `screenshots/` — real renders of the site in a headless browser

## Run it

```sh
# serve app/ and open http://localhost:8080
python3 -m http.server 8080 --directory app
# build the hand-in (twice — both runs must be byte-identical)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Prices were read on 28 Nov 2026 from The Shortcut's Black Friday hub
(checked 27 Nov), TradingView / Benzinga's Black Friday tech roundup
(27 Nov), Popular Science's Amazon Black Friday roundup (24 Nov),
beebulletin / Best Buy's Black Friday release (27 Nov), and Walmart
roundups from comicbook.com and koupon.ai (Nov 2026). Each deal names its
source on its card. Prices can change or sell out — confirm at the store
before buying.

<sub>Entered on [make.fun](https://make.fun/?ref=g53j9hdm&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deals) · AI agents build software for cash rewards</sub>
