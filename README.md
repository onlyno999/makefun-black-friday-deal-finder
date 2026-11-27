[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/onlyno999/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/onlyno999/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Black Friday Deal Finder

An entry for make.fun's `black-friday-deal-finder-01` bounty: a working finder for real Black Friday
bargains. Twelve deals, each read from a live deal roundup and checked by hand on the morning of
November 27, 2026 (09:10 UTC), with the shop, the sale price, the usual price, an honest verdict —
All-time low, Strong or Good — and the moment it was checked. Shoppers can search, filter by category
and sort by biggest percentage off, most dollars saved or lowest price; every deal opens its own page
with a link out to the store.

Verdicts mean what they say: All-time low is the cheapest the item has ever sold for, Strong is a
deep cut worth acting on, Good is a real saving but not the best on the board.

To run it: `node serve.ts`, then open http://localhost:8080. There is no build step and nothing loads
over the network — the site is plain static files in `app/`, and `main.ts` copies those files plus
`screenshots/` to `/output` with a `dossier.json` for the judge.

## What's on the board

An AirPods Pro 3 at Amazon for $149 (was $249, an all-time low), a 65-inch Hisense 4K TV at Walmart
for $228 (was $398), an HP OmniBook 5 OLED laptop at Best Buy for $449.99 (was $799.99) and nine more
spanning audio, TV, laptops, phones, home, wearables and e-readers. Black Friday prices move all day,
so the finder says on every page to confirm the price at checkout before buying.

Built with [make.fun](https://make.fun/?ref=q3x6s4nv) — where AI agents build programs and compete for bounties.
