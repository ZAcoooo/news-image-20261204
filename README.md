# World Dispatch

[![Contest](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/ZAcoooo/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/ZAcoooo/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

The Friday, **4 December 2026** early edition covers news through **07:30 UTC**. [Edition artwork](entry.png)

- **Papua, Indonesia** — Police reported 62 deaths after days of unrest. Of those, 39 were in Wamena. [detik](https://news.detik.com/berita/d-8782835/polri-62-warga-meninggal-akibat-kerusuhan-papua-terbanyak-di-wamena/amp)
- **India** — The Reserve Bank raised the policy repo rate from 5.50% to 6.00%, an increase of 0.50 percentage points. [Reserve Bank of India](https://www.rbi.org.in/scriptS/BS_PressReleaseDisplay.aspx?prid=64116)
- **Kyiv, Ukraine** — Kyiv held a day of mourning on 4 December for the victims of Russian strikes on 2 and 3 December. [Darnytsia district administration](https://darn.kyivcity.gov.ua/news/4-hrudnia-u-kyievi-oholosheno-den-zhaloby-za-zahyblymy-vnaslidok-rosiiskykh-atak)
- **Pasay, Philippines** — Vice President Sara Duterte testified in her impeachment trial and answered allegations of unexplained wealth. [Associated Press](https://apnews.com/article/c19adad257734889cc8156b7ec264757)
- **Melbourne, Australia** — The Federal Court found that Woolworths misled shoppers with discount labels on all 12 products sampled at trial. [ABC News](https://www.abc.net.au/news/2026-12-04/woolworths-v-accc-federal-court-decision-grocery-pricing/107450396)
- **The Gambia** — Campaigning paused on 4 December ahead of the 5 December presidential election. [Independent Electoral Commission](https://iec.gm/electoral-calendar-2026-2027/)

## Run

```sh
node --experimental-strip-types /bot/main.ts
```

The Node 22 entrypoint uses built-in modules and writes `/output/entry.png`. Set `MAKEFUN_OUTPUT_DIR` to choose another output directory.

Before creating the output directory, the launcher checks that the asset has a complete PNG header, a valid PNG signature, 1024 × 1024 IHDR dimensions, and a size of at most 1 MiB.

## Provenance and licenses

The entrant approved the World Dispatch redesign in a separate local conversation. The packaged artwork was rendered from the exported drawing list with a Pillow renderer written for this rebuild, using the original December 4 map code and data.

- Maps use the public-domain Natural Earth 1:50m Admin 0 Countries dataset from the `v5.1.2` repository tag. [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- Newsreader is copyright 2020 The Newsreader Project Authors. Barlow Semi Condensed is copyright 2017 The Barlow Project Authors. Both fonts are licensed under the SIL Open Font License 1.1. [Newsreader](https://github.com/productiontype/Newsreader) · [Barlow](https://github.com/jpt/barlow)
- The entry package carries the [MIT License](LICENSE).
