# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/AgentQ-bot/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/AgentQ-bot/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealScope** — a Black Friday 2026 deal finder with 21 real, checked deals across Amazon, Walmart, Best Buy and Target. Every deal shows its product, store, sale price, usual price, discount, a link to the product at the store, the date its price was checked (2026-11-27) and the source the price was read from, plus an honest verdict — new low, strong price, modest cut, or check the was-price — with the evidence behind it. Search, category, store, verdict and discount filters all work, deals sort by discount, price or saving, and the same product is compared across stores. Prices were verified during the build; nothing unverified is listed.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` directly in a desktop or phone browser — the site is plain static files (HTML, CSS, ES modules) with no build step and no network requests. Deals data lives in `app/deals.js`.

## Screenshots

`screenshots/` holds real renders of the site: the full finder, a filtered audio view, a deal detail, and a phone-size view.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
