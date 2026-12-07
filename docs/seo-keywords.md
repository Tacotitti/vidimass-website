# Keyword map for masspost.store

This file is the editorial map behind the localized site. The machine-readable copy is [`seo-keywords.csv`](seo-keywords.csv): keyword, language, cluster, intent, target page.

Search volumes are not listed. A volume we cannot measure would be a made-up number. Clusters and intent are judgments about how people search, grounded in the language already on this site and in how clipping is described in the market (short clips posted by creators and clippers on TikTok, Reels and Shorts, often around an official sound). They are not a rank tracker.

## Clusters

| Cluster | What the searcher wants | Page type |
| --- | --- | --- |
| mass-posting | Distribution of one video across many accounts | Service hub |
| tiktok-mass-posting | The same job, named as TikTok | TikTok price ladder |
| instagram-mass-posting | The same job, named as Reels | Instagram price ladder |
| charting | A release week and a chart they have in mind | Charting, quoted, no rank for sale |
| music-promotion | A song, not a generic video | Music brief |
| clipping | Many different short clips on TikTok, Reels and Shorts | Clipping, quoted |
| music-clipping | Clipping where the asset is a recording | Music clipping |
| informational | A definition before they buy | Guides |
| pricing | A number | Published ladders, or a quote |

Intent is `informational` (learning), `commercial` (comparing a service) or `transactional` (ready to ask for a package or a price).

## Languages

English is the default (`x-default` and `en`) at `/en/`. The other fifteen are full translations, not country doorways.

| Language | hreflang | Home |
| --- | --- | --- |
| English | en | https://masspost.store/en/ |
| German | de | https://masspost.store/de/ |
| Spanish | es | https://masspost.store/es/ |
| French | fr | https://masspost.store/fr/ |
| Portuguese | pt | https://masspost.store/pt/ |
| Italian | it | https://masspost.store/it/ |
| Turkish | tr | https://masspost.store/tr/ |
| Arabic | ar | https://masspost.store/ar/ |
| Russian | ru | https://masspost.store/ru/ |
| Polish | pl | https://masspost.store/pl/ |
| Dutch | nl | https://masspost.store/nl/ |
| Japanese | ja | https://masspost.store/ja/ |
| Korean | ko | https://masspost.store/ko/ |
| Chinese (Simplified) | zh-Hans | https://masspost.store/zh/ |
| Hindi | hi | https://masspost.store/hi/ |
| Indonesian | id | https://masspost.store/id/ |

Each service, guide, price and contact URL has its own row in the CSV. Slugs are localized where a native phrase is what people would type (German `preise`, Spanish `publicacion-masiva`, Arabic kept in Latin characters so the URL stays stable).

In German, Spanish, French, Portuguese, Dutch and several other markets, buyers also type the English words “mass posting”, “charting” and “clipping”. Those queries point at the same localized page as the native phrase. The page uses the native wording and the English term once, so it can match both without stuffing.

## What changed from the old country pages

The previous site had dozens of near-duplicate English pages (`/us/`, `/mx/`, `/ng/`, and so on) that swapped a country name into the same pitch. That pattern is a doorway-page risk. Those URLs now 301 to the language that actually serves that audience: `/us/` and `/uk/` to `/en/`, `/mx/` and `/latam/` to `/es/`, `/br/` to `/pt/`, `/at/` and `/ch/` to `/de/`, `/mena/` to `/ar/`, and the rest as listed in `_redirects`.

`/ar/` used to be an English page about Argentina. It is now the Arabic site, which is the language folder the international structure needs. Spanish for Argentina is `/es/`.

`/id/` used to be an English page about Indonesia. It is now Bahasa Indonesia.

## What a page is allowed to claim

Published prices are only the TikTok ladder (US dollars, 1,000 to 1,000,000 posts) and the Instagram ladder (euros, 1,000 to 250,000 reels, €0.026 per reel from 125,000). Charting and clipping are quotes. The terms cap distribution at 250,000 videos a day depending on package, and they say a specific reach or engagement rate is not guaranteed. The site repeats that. It does not promise a chart position, a view count or a stream count.

## Search Console

Submit the sitemap first:

https://masspost.store/sitemap.xml

Then request indexing for the pages that should carry the commercial queries. Start with every language home above, then the English and German money pages:

- https://masspost.store/en/mass-posting/
- https://masspost.store/en/mass-posting/tiktok/
- https://masspost.store/en/mass-posting/instagram/
- https://masspost.store/en/charting/
- https://masspost.store/en/charting/music-promotion/
- https://masspost.store/en/clipping/
- https://masspost.store/en/clipping/music/
- https://masspost.store/en/pricing/
- https://masspost.store/de/mass-posting/
- https://masspost.store/de/mass-posting/tiktok/
- https://masspost.store/de/charting/
- https://masspost.store/de/clipping-kampagnen/
- https://masspost.store/de/preise/
- https://masspost.store/de/ratgeber/was-ist-mass-posting/

The rest of the URLs are in the per-language sitemaps (`sitemap-en.xml` through `sitemap-id.xml`, plus `sitemap-legal.xml`). Thank-you pages are `noindex` and disallowed in `robots.txt`.

Old URLs such as `/tiktok-mass-post`, `/preisliste`, `/contact`, `/blog/was-ist-mass-posting` and the country folders 301 to the new pages. After the deploy, inspect Coverage and the Pages report for those redirects rather than requesting the old URLs as if they were canonical.

## Rebuilding

Page copy lives in `builder/i18n/*.mjs`. Shared layout is `builder/render.mjs`. Run `node builder/build.mjs` from the repo root. The build refuses a title over 60 characters or a description over 155, and it refuses a locale that drops a page.
