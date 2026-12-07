# SEO Improver — weekly report, 2026-12-07

**PR this run:** [#30 — SEO-DECAY-010 #2 + SEO-CANNIBAL-002 follow-up: control guide refresh, gift-guide links](https://github.com/justfiguringitout-ship-it/padel-courts-finder/pull/30), merged `1ba5ac6` (merge commit; control content `12e9fb5`, page dates `f4d685b`; gift links `e42669f`, page dates `cd69e57`). Build 917 pages, `links:audit` 0 unpaid links.

**Property:** `sc-domain:padelcourtsfinder.com`
**Measured window:** 2026-11-07 → 2026-12-04 (28 days) vs 2026-10-10 → 2026-11-06
**Clean 7-day read:** 2026-11-28 → 2026-12-04 vs 2026-11-21 → 2026-11-27 (non-overlapping, both Saturday → Friday)
**Prior run:** 2026-11-30
**Data source:** Google Search Console HTTP API via `~/.claude/scripts/gsc_query.py`. Pulled 12-07 ~07:40 ET; data ran through 12-05 (42 clicks, Saturday, treated as partial and excluded from every comparison). Every pull used a limit above the row count returned (619 / 606 pages, 2,687 / 2,417 queries, 4,383 / 3,855 query×page rows for the 7-day reads; 5,241 / 5,280 queries and 10,290 / 10,526 query×page rows for the 28-day compare; a 30-day date×page pull of 11-07 → 12-06, 12,961 rows, for the daily cohort series). www and non-www rows merged per path. URL Inspection API for 30 URLs. One read of status.search.google.com. No browser use.

---

## 1. Executive summary

**Clicks 404 (−53, −12%)** on 32,086 impressions (**+12%**), CTR 1.26% (from 1.60%), **position 14.13 (from 11.20)** — the worst week for position in the series and the second-lowest for clicks. The ten-week series is 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → **404**. The 28-day view is **1,849 clicks (−479, −21%)** on 125,456 impressions (−15%), position 11.26 (from 9.08). Mobile 274 (335), desktop 128 (118); US 231 (273), UK 22 (34).

**The December 2026 core update is still rolling** (started 11-24 15:02 UTC, no end on the dashboard at run time; day 13). This week has its signature: impressions up and position down in every cohort at once — racket 14.6 → 16.6, state 7.4 → 10.0, courts 10.7 → 14.8, city 9.1 → 11.6, near 6.6 → 8.8, reviews 10.7 → 15.9. The extra impressions are low-position appearances for queries the site did not use to show for: `/california` now surfaces for `padel courts near me` at 36 (0 / 40, was 0 / 5 @ 7.2) and `padel club near me` at 66; `/search` shows for `padel courts near me` at 48.5 on 71 impressions (19). That is the reshuffling of a rollout in progress, not a page problem, and nothing on the site should be changed in response to it. 11-30 (Mon) was the worst position day in the series at 16.1; 12-03 (Thu) the lowest click day at 39.

**Shipped:** SEO-DECAY-010 #2, the refresh of `/blog/best-padel-rackets-control` (28d 42 clicks, was 98 before the November update; position 7.6 held, impressions −57%), in the template of the pages that held, with the import-only NOX ML10 moved to an honourable mention, the HEAD Extreme Evo taking its slot, and the order made consistent with the page's own stated rule (§4). Plus the pre-committed SEO-CANNIBAL-002 follow-up: a "Best Padel Gifts 2026" card in the Keep Reading block of the four highest-clicking racket guides, because the rebuilt gift page is still at position 37–44 on every gift query two weeks after its crawl and the season is now.

**The single most important action (Dito, 6 clicks):** the indexing queue in §4b — the refreshed control guide so the 12-21 read is clean, four club pages from the 11-30 batch that Google has still not fetched at seven days, and the Westerly city page. Last week's wave was actioned (intermediate, shoes and gifts were all crawled 12-02 / 12-03), which is why two blocked PRs can finally be read next week.

---

## 2. Movement since last run

| Cohort | 7d clicks | Δ vs prior 7d | 7d impr (prior) | 7d CTR (prior) | 7d pos (prior) | pages w/ click (prior) | 28d clicks | Δ vs prior 28d | 28d pos (prior) |
|---|---:|---:|---|---|---|---|---:|---:|---|
| racket guides (broad + modifier) | 95 | −9 | 5,076 (4,840) | 1.87% (2.15%) | **16.6 (14.6)** | 15 (13) | 413 | −118 | 14.1 (11.0) |
| state | 91 | −4 | 3,741 (3,374) | 2.43% (2.82%) | **10.0 (7.4)** | 15 (19) | 392 | −44 | 8.3 (7.4) |
| `/courts/*` | 85 | +5 | 10,083 (9,033) | 0.84% (0.89%) | **14.8 (10.7)** | 49 (48) | 342 | −124 | 11.6 (9.5) |
| city | 64 | **−18** | 5,596 (5,125) | 1.14% (1.60%) | **11.6 (9.1)** | 22 (26) | 303 | −32 | 10.4 (9.3) |
| `/padel-near/*` | 17 | **−14** | 411 (401) | 4.14% (7.73%) | 8.8 (6.6) | 16 (16) | 82 | +12 | 7.3 (7.4) |
| other (`/search`, `/get-started/*`, `/state-of-us-padel-2026`) | 17 | +4 | 2,768 (1,711) | 0.61% (0.76%) | 19.6 (14.1) | 7 (4) | 58 | +27 | 15.7 (14.6) |
| homepage | 15 | +4 | 780 (646) | 1.92% (1.70%) | 11.0 (8.4) | 1 | 66 | +6 | 8.9 (8.5) |
| `/blog/*` other (how-to, city guides) | 14 | −5 | 3,514 (2,884) | 0.40% (0.66%) | 18.8 (17.4) | 7 (8) | 119 | −146 | 14.7 (10.4) |
| `*-review` | 8 | **−16** | 1,127 (1,207) | 0.71% (1.99%) | **15.9 (10.7)** | 6 (8) | 82 | −55 | 11.5 (8.5) |

Same cohort classifier as 11-30. The 28-day column is now 11-07 → 12-04 against 10-10 → 11-06: the first window that is almost entirely post-11-10 against one that is entirely pre-update, so its deltas are the two core updates written out in full (−479 clicks, −21%).

### Daily clicks by cohort

| Date | racket | courts | state | blog-other | city | review | home | near | site pos |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 11-27 Fri | 17 | 10 | 16 | 4 | 12 | 4 | 1 | 5 | 11.1 |
| 11-28 Sat | 12 | 10 | 12 | 2 | 10 | 1 | 2 | 4 | 13.4 |
| 11-29 Sun | 19 | 13 | 19 | 4 | 12 | 2 | 3 | 2 | 14.6 |
| 11-30 Mon | 10 | 12 | 18 | 6 | 9 | 0 | 0 | 3 | **16.1** |
| 12-01 Tue | 13 | 17 | 9 | 0 | 10 | 1 | 4 | 3 | 14.7 |
| 12-02 Wed | 12 | 12 | 18 | 0 | 9 | 2 | 2 | 2 | 13.5 |
| 12-03 Thu | 13 | 9 | 6 | 1 | 6 | 0 | 3 | 0 | 13.7 |
| 12-04 Fri | 16 | 12 | 9 | 1 | 8 | 2 | 1 | 3 | 11.9 |
| 12-05 Sat (partial) | 4 | 7 | 13 | 2 | 8 | 3 | 2 | 3 | 13.9 |

Racket-guide impressions ran 600–820 a day, with a 1,023 spike on 11-30 (the day after PR #29 went live and before it was crawled); other-blog impressions 420–620 a day, up from 350–480 last week with no clicks to show for it (0.40% CTR). The 11-28 position step flagged last week (13.4) was the start of this week's pattern, not a one-day artefact.

### Blog pages, 7d this week vs prior (impression ratio ≥ 0.8 = held)

| Page | 7d clicks (prior) | Impr ratio | Pos (prior) | 28d clicks (prior) |
|---|---|---:|---|---|
| `/blog/best-padel-rackets-spin` | **23 (23)** | 1.11 | 5.5 (5.5) | 73 (24) |
| `/blog/best-padel-rackets-tennis-elbow` | 17 (16) | 1.04 | 6.7 (5.5) | 64 (59) |
| `/blog/best-lightweight-padel-rackets` | 14 (20) | 1.09 | 7.2 (6.6) | 66 (58) |
| `/blog/best-nox-padel-rackets` | 9 (13) | **0.77** | 7.9 (6.6) | 47 (21) |
| `/blog/best-padel-rackets-advanced` | 6 (5) | 0.96 | 16.5 (16.3) | 18 (20) |
| `/blog/best-wilson-padel-rackets` | **5 (0)** | 1.08 | 10.3 (8.5) | 12 (8) |
| `/blog/best-padel-rackets-control` | 4 (4) | **0.63** | **11.0 (8.6)** | 42 (98) |
| `/blog/best-padel-rackets-intermediate` | 4 (3) | 1.04 | 30.5 (28.3) | 21 (100) |
| `/blog/best-teardrop-padel-rackets` | 4 (5) | 1.30 | 29.7 (27.0) | 18 (52) |
| `/blog/best-padel-clubs-phoenix` | 4 (0) | 1.33 | 17.4 (7.1) | 15 (29) |
| `/blog/padel-bandeja-explained` | 3 (1) | 0.87 | 7.1 (7.2) | 11 (5) |
| `/blog/padel-court-dimensions` | 3 (1) | **1.77** | 9.8 (7.9) | 9 (2) |
| `/blog/best-padel-rackets-beginners` | 2 (0) | 1.13 | 58.8 (63.1) | 5 (22) |
| `/blog/best-padel-rackets-2026` | 2 (1) | 1.02 | 45.5 (40.1) | 8 (9) |
| `/blog/best-padel-rackets-power` | 2 (0) | 2.12 | 25.0 (21.1) | 5 (9) |
| `/blog/wilson-optix-v1-review` | 2 (4) | 0.97 | 7.3 (5.3) | 13 (8) |
| `/blog/best-budget-padel-rackets` | 1 (7) | 1.03 | 11.2 (9.7) | 17 (25) |
| `/blog/wilson-bela-v3-review` | 1 (5) | 0.76 | 8.3 (7.2) | 13 (25) |
| `/blog/wilson-blade-elite-v2-review` | 1 (4) | **0.56** | **16.8 (7.7)** | 10 (9) |
| `/blog/best-padel-shoes` | 1 (2) | 1.22 | 22.7 (22.4) | 11 (39) |
| `/blog/best-padel-rackets-women` | 1 (4) | 1.09 | 35.5 (33.1) | 8 (8) |
| `/blog/best-round-padel-rackets` | 1 (1) | 1.07 | **20.3 (12.8)** | 3 (9) |
| `/blog/best-padel-bags` | **0 (8)** | 1.15 | 24.1 (22.2) | 9 (13) |
| `/blog/bullpadel-neuron-review` | 0 (5) | 1.22 | 12.7 (9.9) | 5 (1) |
| `/blog/padel-gifts` | 0 (2) | 1.31 | 38.2 (37.2) | 2 (0) |
| `/blog/nox-at10-genius-18k-review` | 0 (1) | 1.13 | **35.9 (24.7)** | 12 (48) |
| `/blog/padel-scoring-explained` | 0 (2) | 0.90 | 9.3 (8.2) | 3 (1) |
| `/blog/padel-vs-pickleball` | 0 (0) | 1.62 | 26.1 (24.1) | 0 (0) |

The held-vs-collapsed split survives a third week: every page created or rewritten from 08-28 on is at or above its prior 28 days (spin 73 vs 24, lightweight 66 vs 58, tennis elbow 64 vs 59, NOX 47 vs 21, Wilson 12 vs 8); every pre-August page is at a fifth to two-thirds (intermediate 21 vs 100, control 42 vs 98, teardrop 18 vs 52, NOX 18K review 12 vs 48, shoes 11 vs 39, beginners 5 vs 22). The reviews cohort gave back all of last week's bounce (24 → 8); the Blade Elite V2 review lost nine places. Spin is the one page the December update has not touched: 23 / 753 @ 5.5 both weeks.

### Biggest 7-day page movements

| Page | Clicks | Δ | Impr | Pos (prior) | Note |
|---|---:|---:|---:|---|---|
| `/blog/best-padel-bags` | 0 | **−8** | 121 | 24.1 (22.2) | last week's 8 were one week of long-tail and French queries, as called |
| `/blog/best-budget-padel-rackets` | 1 | −6 | 320 | 11.2 (9.7) | impressions flat, CTR gone |
| `/blog/best-lightweight-padel-rackets` | 14 | −6 | 669 | 7.2 (6.6) | impressions +9%; the clicks went with the half-place |
| `/california/palm-desert` | 1 | −6 | 21 | 15.1 (5.6) | impressions −61% |
| `/california/los-angeles` | 15 | −5 | 1,187 | 9.8 (9.5) | third week of CTR erosion on flat impressions: 2.6% → 1.7% → 1.3% |
| `/illinois/chicago` | 3 | −5 | 278 | **16.8 (9.2)** | `padel chicago` 0 / 13 @ 8.2 (0 / 36); the guide twin took 1 |
| `/new-york` | 46 | −5 | 1,409 | 7.0 (5.9) | `padel nyc` 10 / 173 @ 3.3 held; `padel court` 0 / 49 @ 6.6 |
| `/blog/bullpadel-neuron-review`, `/blog/wilson-bela-v3-review` | 0, 1 | −5, −4 | | 12.7 (9.9), 8.3 (7.2) | the review cohort's bounce reversed |
| `/florida/orlando` | 1 | −4 | 270 | 9.3 (7.1) | |
| `/state-of-us-padel-2026` | 0 | −4 | 330 | 7.3 (7.0) | impressions +42%, no clicks |
| `/blog/best-wilson-padel-rackets` | 5 | **+5** | 345 | 10.3 (8.5) | first clicks in two weeks; `best wilson padel racket` cluster |
| `/california` | 11 | +4 | 337 | **22.5 (7.6)** | position is the near-me impressions at 36–66 (above); `padel california` 2 / 15 @ 5.6 is the real ranking |
| `/courts/m-padel-cincinnati` | 9 | +4 | 58 | 7.7 (5.9) | top club page of the week |
| `/` | 15 | +4 | 780 | 11.0 (8.4) | `padel court near me` 2 / 36 @ 7.1; `padel courts near me` 0 / 73 @ 9.0 (1 / 60 @ 6.7) |
| `/blog/best-padel-clubs-phoenix` | 4 | +4 | 36 | 17.4 (7.1) | |
| `/new-york/brooklyn` | 6 | +4 | 169 | 10.5 (9.2) | |
| `/georgia/atlanta` | 7 | +3 | 293 | 9.2 (7.8) | `padel atlanta` 3 / 54 @ 9.1 (0 / 46 @ 6.0) — three places worse, clicks back |

### Tracked keywords (`rankings.csv`, 95 rows, 28d position vs prior 28d)

12 gained · 32 flat · 48 lost · 2 new · 1 dropped. Seeds: `padel courts near me` 10.1 (5.2), 48 clicks (53), the homepage's share of it 6 / 253 @ 7.7; `padel near me` 7.4 (5.8), 39 (61); `best padel racket` 38.7 (31.7); `best padel racket for beginners` 51.3 (19.2); `padel court cost` 25.7 (14.9); `padel vs pickleball` 21.7 (25.8) on 15 impressions; `indoor padel courts` 22.1 (9.5); `what is padel` and `padel racket review` have no rows. Gains: `padel vs pickleball` +4.0, `how to play padel` 35.8 (42.0) on 145 impressions, `bandeja padel` 6.6 (9.7) on 349. Losses, all pre-August content or directory head terms: `best padel rackets for beginners` 60.0 (22.4), `best beginner padel racket` 52.3 (16.3), `nox at10 genius 18k` 49.6 (15.2), `best intermediate padel racket` 40.3 (10.5), `best padel rackets for intermediate players` 30.2 (9.8), `best padel racket for intermediate` 32.8 (13.4), `best padel shoes` 36.3 (16.7), `best padel shoes 2026` 21.9 (10.3), `padel court construction cost` 34.7 (15.0), `padel austin` 23.5 (10.5), `padel club near me` 18.5 (9.1). `padel` itself: 586 impressions on 28 days against 2,868 — the broad head term is being shown far less, which is most of the 28-day impression loss.

---

## 3. Did last week's changes work

| ID | Status | Verdict |
|---|---|---|
| **SEO-DECAY-010 #1** (intermediate refresh, PR #29, `c4de8b0`) | **Crawled 12-02** (two days after merge; Dito's wave-1 request) | Two days of post-crawl data. Page 4 / 242 @ 30.5 (3 / 232 @ 28.3); 28d 21 / 1,485 @ 18.1 (100 / 3,446 @ 9.1). Head terms unchanged in a week: `best padel racket for intermediate` 0 / 39 @ 39.9 (43.3), `best padel rackets for intermediate players` 0 / 36 @ 33.4 (30.5), `best intermediate padel racket` 0 / 12 @ 65.4 (56.5). The question query `what is the best padel racket for intermediate players?` 0 / 6 @ 8.3 (0 / 13 @ 4.2) — fewer impressions and four places worse, but on six impressions inside a rollout. Nothing to read yet; **full judgement 12-14 as planned**. Because the page was recrawled, the pre-committed trigger for #2 fired (§4) |
| **SEO-CANNIBAL-002** (gifts, PR #25 + Dito's rebuild; crawled 11-23, again 12-03 after Dito's 12-01 paid-links edit) | **Second read: not working. Follow-up shipped** | Page 0 / 231 @ 38.2 (2 / 176 @ 37.2): impressions +31%, position a place worse, zero clicks. Gift queries site-wide **0 / 205 @ 40.9** (0 / 198 @ 41.2); 28d 0 / 752 @ 36.8. `padel gifts` 0 / 18 @ 44.9; `padel gifts for men` 0 / 20 @ 40.5; `padel gifts for her` 0 / 40 @ 43.3 (most of those impressions go to the Mother's Day page, not the gift guide); `gifts for padel players` 0 / 12 @ 47.8; `padel christmas gifts` still no impressions at all. Two weeks in the index, two crawls, no movement: the rewrite alone is not going to lift it inside the season. The 11-30 report pre-committed the next lever as off-page — internal links from the racket guides for the season — and that shipped in this run's PR (§4). Read 12-14; if the gift queries are still at 40 then, the page sits out this December and the January plan is a title that targets the queries Google actually shows it for |
| **SEO-STRIKE-006** (bandeja question heading, PR #27, crawled 11-24) | **First real read: early positive, hold** | Page 3 / 499 @ 7.1 (1 / 571 @ 7.2). `bandeja padel` **2 / 69 @ 6.4** (0 / 76 @ 7.2) — the first clicks on the head term in five weeks and a place gained; `bandeja` 0 / 107 @ 7.9 (0 / 149 @ 8.9), a place gained on fewer impressions; `what is bandeja` 0 / 6 @ 8.2 (8.1); `what is a bandeja in padel` 0 / 5 @ 7.8 (4.5); `what is a bandeja beater?` 0 / 11 @ 4.6 (5.7). 28d: `bandeja padel` 4 / 349 @ 6.6 (0 / 184 @ 9.7); `bandeja` 0 / 564 @ 8.7 (0 / 840 @ 9.5). Both head terms up about a place in the first full week after the crawl while every cohort around them lost ground — consistent with the heading helping, not proof. The impression drop (−13% to −28%) continues from last week and is the December update. No edits; read again 12-14 |
| **SEO-CTR-008** (shoes Q&A block, PR #26) | **Crawled 12-02** (23 days after the PR) | Two days of post-crawl data. Page 1 / 599 @ 22.7 (2 / 491 @ 22.4); 28d 11 / 2,499 @ 18.8 (39 / 4,399 @ 11.5). `best padel shoes` 0 / 70 @ 49.1 (0 / 39 @ 47.8); `best padel shoes 2026` 0 / 40 @ 38.0 (0 / 73 @ 29.4); the question queries hold (`who makes lightweight shoes for competitive padel?` 0 / 94 @ 3.4, `what are the best padel shoes for intermediate players?` 0 / 41 @ 5.4, `where to find padel shoes with reinforced toes?` 0 / 36 @ 4.7, `what are the most comfortable padel shoes under $150?` 0 / 32 @ 3.4). Finally judgeable: **first read 12-14** |
| **SEO-CANNIBAL-003** (22 city-guide posts vs city pages) | **Awaiting Dito's pick** | Guides 5 clicks this week (2), 28d 61 (151). Phoenix guide 4 / 36 @ 17.4 (0 / 27 @ 7.1) took the week's clicks on a worse position; `padel chicago` 28d 4 / 151 @ 7.4 with the guide still the top page (4 / 81 @ 5.5) and `/illinois/chicago` at 0 / 69 @ 9.4 — the cannibalisation is unchanged. Option (a) from 11-23 stands. Nothing built until he picks |
| **SEO-INDEX** (club rule; stragglers) | **Rule holds; wave 1 was actioned** | The 11-30 batch: **14 of 18 indexed within seven days** (five within twelve minutes, the rest crawled 12-01 and 12-05); four stragglers — TEMPO Heights and Social District Houston "unknown to Google", Smash Labs Racquet Club and Knickerbocker Country Club "Discovered – currently not indexed". The 12-07 batch (`323dd9c`, pushed 05:20 ET) had **all three new clubs indexed and crawled by 07:45 ET**. Diablo, Phantom and Vitesse are all "Discovered – currently not indexed" at 37–38 days (Phantom and Vitesse moved from "unknown" since 11-30, which is what a request looks like when Google declines to crawl). `/rhode-island/westerly` "unknown" at seven days |
| **SEO-CONTENT-010 / -009 / -008** (lightweight, NOX, budget) | Held on impressions, lost CTR | 14 / 669 @ 7.2 (20 / 613 @ 6.6); 9 / 467 @ 7.9 (13 / 604 @ 6.6); 1 / 320 @ 11.2 (7 / 310 @ 9.7). 28d 66 / 47 / 17. Spin (closed) 23 / 753 @ 5.5 — unchanged, the strongest page on the site. Tennis elbow 17 / 385 @ 6.7 (16 / 370 @ 5.5), 28d 64. Wilson 5 / 345 @ 10.3 (0 / 319 @ 8.5), 28d 12 |
| **SEO-DECAY-004 / -007 / -005** (beginners, 2026 guide, NOX 18K review) | Record | Beginners 2 / 296 @ 58.8 (28d 5, was 22); 2026 guide 2 / 154 @ 45.5 (28d 8); NOX 18K review 0 / 198 @ 35.9 (24.7), 28d 12 (48) — eleven places lost this week. January year-swap plan stands with the refresh attached |
| **SEO-DECAY-006** (city intro sentence, closed 11-30) | Closed; record | Cohort 64 / 5,596 @ 11.6 / 1.14% (82 / 5,125 @ 9.1 / 1.60%): both trigger conditions that were met two weeks running failed this week. The December update took back the position gain across all nine tracked city pages. Not reopened — a title-less intro change cannot be expected to hold through a rollout, and the decision rule was for the post-November read |
| **Dito's 10-31 content** | Holding on impressions | Scoring 0 / 319 @ 9.3; dimensions 3 / 645 @ 9.8 (impressions +77%, `padel court dimensions` 28d 1 / 219 @ 12.1); glossary 5 / 637 @ 7.8 (3 / 538 @ 7.3). `/blog/padel-vs-pickleball` 0 / 47 @ 26.1 (0 / 29 @ 24.1); 28d 0 / 109 @ 20.8 (0 / 662 @ 25.0) |
| **Club-page cohort** | Clicks up, position down | 85 clicks (+5), 49 pages with a click, impressions +12%, position 10.7 → 14.8, CTR 0.84%. Top pages: M Padel Cincinnati 9 / 58 @ 7.7, Cascadia 7 / 53 @ 4.1, M Padel Minneapolis 6 / 122 @ 6.9 (shipped 11-23). Club-name queries: `laredo padel club` 0 / 310 @ 9.7 (no clicks on 28d 274), `padel x miami` 28d 2 / 400 @ 9.4, `padeland` 0 / 281 @ 8.3. 28d 342 (466) |

**Confounders this week.** The December 2026 core update, rolling all seven days (day 4 to day 10 of the rollout). Site-side inside the window: PR #29 (intermediate refresh, live 11-30, crawled 12-02) and Dito's 12-01 paid-links pass (`12e4717`: gift picks moved to Amazon or unlinked on `/blog/padel-gifts`, which was then recrawled 12-03). After the window: the 12-07 club batch (`323dd9c`, three coming-soon clubs added, three opened, four updated) and this run's PR. Nothing touched `/courts/*` templates, `robots.txt`, canonicals or `next.config.ts`.

---

## 4. This week's improvements

### SEO-DECAY-010 — core-update refresh order: #2 control guide *(SHIPPED — see PR at top)*

**Trigger.** The 11-30 rule was: ship #2 only if #1 has been recrawled, so two refreshes are never unread at once. The intermediate guide was crawled 12-02. The December update is still rolling and is recorded as the confounder for both reads, as it was for #1.

**Evidence.** `/blog/best-padel-rackets-control`: 28d 42 / 1,117 @ 7.6 (98 / 2,612 @ 7.5) — position held, impressions −57%, clicks −57%; 7d 4 / 123 @ 11.0 (4 / 196 @ 8.6). `best control padel racket` 28d 8 / 55 @ 6.1 (3 / 120 @ 6.6); `best padel racket for control` 2 / 31 @ 7.1 (2 / 107 @ 6.4); `control padel racket` 0 / 31 @ 13.2 (0 / 103 @ 9.2). A page-one page that Google is showing less than half as often: the classic shape of the demotion the November update applied to every pre-August guide.

**Change shipped** (content `12e9fb5`, page dates `f4d685b`):
- **Every pick is sold by a US store today.** The NOX ML10 Pro Cup (old #2; Amazon dropped it, NOX ships from Spain) becomes an honourable mention with its review link and NOX's euro price, no store link — the same treatment PR #29 gave it. Its slot goes to the **HEAD Extreme Evo** (7.3/10, 8/10 control, 9/10 comfort, $99.95, Amazon), already a pick in the beginner, tennis-elbow, lightweight and women's guides.
- **Order now follows the page's own stated rule** — control score, tie broken by comfort, then overall score: Wilson Optix V1 (9 / 10), HEAD Extreme Evo (8 / 9, 7.3), Babolat Contact (8 / 9, 7.0), NOX AT10 Genius 18K (8 / 7, adjustable weight), Bullpadel Neuron 2025 (8 / 7). This is more than the "light refresh, no re-ranking" the 11-30 plan called for, for two reasons recorded here: the unbuyable pick was the stated exception, and the old order contradicted the page's own methodology sentence (the Contact at 8 / 9 sat below two 8 / 7 rackets). The sticky bar and the top three Quick Picks (Optix, Contact, NOX 18K) are unchanged; the Evo is added as "Best for Arm Protection".
- **The October template:** compare table with shape / weight / face / control / comfort / score / price, a provenance note (scores and prices copied from the reviews, last checked October–December 2026, nothing re-tested), "How we ranked the best control padel rackets", and "Which control racket is right for you" with a named pick per player type. `GEAR_DISCLOSURE` shared text.
- **FAQ:** new first question "What is the best control padel racket in 2026?" with an answer that names a buyable racket (the Optix, with the NOX 18K and the Evo as the power and under-$100 alternatives); the beginner-guide answer corrected to the three rackets actually in that guide (Contact, Evo, Optix). FAQPage, Article (`dateModified` 2026-12-07) and ItemList schema updated. **Title, meta and H1 unchanged** (the page's head terms still rank 6–7; the intermediate precedent kept the H1 too).
- **Cross-references:** the spin guide no longer calls the ML10 "the #2 pick in our control guide"; the Neuron review no longer calls it "our top overall pick for intermediate players" (stale since PR #29 — missed last week). Blog index excerpt and read time updated. Keep Reading: the intermediate card now says six picks from $149; the tennis elbow guide added.

**Baselines for the 12-21 read** (7d / 28d): page 4 / 123 @ 11.0 and 42 / 1,117 @ 7.6; `best control padel racket` 0 / 6 @ 8.8 and 8 / 55 @ 6.1; `best padel racket for control` 0 / 4 @ 18.0 and 2 / 31 @ 7.1; `control padel racket` 0 / 1 @ 7.0 and 0 / 31 @ 13.2; `best padel rackets for control` 0 / 1 @ 1.0 and 1 / 17 @ 6.1. **Expected effect:** impressions back toward the pre-update 2,600 / 28d with position held at 6–8, so clicks back toward 100 / 28d; the new FAQ question starting to show for `what is the best control padel racket` if that query exists. Judged 12-21 (two weeks after the crawl, which needs the §4b request); if the page is not recrawled by 12-14, it goes back in the queue.

**Next in order (one per run, only after the control page is recrawled):** #3 the teardrop and round shape pages together (SEO-DECAY-009: teardrop 4 / 133 @ 29.7, 28d 18 vs 52; round 1 / 121 @ 20.3, 28d 3 vs 9 — both have pre-August picks and the ML10 problem), then #4 shoes after the 12-14 read of PR #26 decides whether a Q&A block was enough, then #5 the NOX 18K review (0 / 198 @ 35.9, eleven places lost this week) with the January year-swap.

### SEO-CANNIBAL-002 — gifts follow-up *(SHIPPED in the same PR, `e42669f`)*

The pre-committed off-page lever: a "Best Padel Gifts 2026" card in the Keep Reading block of the four highest-clicking blog pages — spin (23 / 753 @ 5.5), tennis elbow (17 / 385 @ 6.7), lightweight (14 / 669 @ 7.2) and NOX (9 / 467 @ 7.9). No change to the gift page itself (Dito's). **Expected effect:** modest — four internal links from page-one guides will not move a page from 40 to page one in two weeks, but they are the only lever left that does not touch the content, and the four guides are crawled often. **Read 12-14:** gift queries site-wide 0 / 205 @ 40.9; `padel gifts` 0 / 18 @ 44.9; `padel gifts for men` 0 / 20 @ 40.5; page 0 / 231 @ 38.2. If still at 40, the page sits out December and January gets a title aimed at the queries it actually shows for.

### SEO-STRIKE-006 — bandeja *(HOLD; read 12-14)*

Both head terms up about a place in the first full post-crawl week, the first clicks on `bandeja padel` in five weeks. Too small to call inside a rollout. No edits.

### SEO-CTR-008 — shoes *(first read 12-14)*

Crawled 12-02 after 23 days. Baselines in §3. Nothing to do until the read.

### SEO-CANNIBAL-003 — city guides *(DECISION FOR DITO, P2)*

Unchanged from 11-23: option (a) — rewrite the seven guides with ≥8 clicks (Phoenix, Chicago, Miami, San Francisco, New Jersey, Dallas, Atlanta) as editorial rankings and 301 the fifteen sub-5-click ones to their twin or state page. Needs his yes on the split before anything is built.

### Not acted, on purpose

- **The December update's position reshuffle** — `/california` at 36–66 for near-me queries, `/search` at 48 for `padel courts near me`, every cohort a few places worse on more impressions. These are mid-rollout appearances for queries the pages do not target; reacting to them with page changes would be noise on top of noise. Measure again after the dashboard logs the end.
- **`/california/los-angeles`** — third week of CTR erosion (2.6% → 1.7% → 1.3%) on flat impressions and position. The city intro sentence is closed; a title test is the only lever and it would be unreadable inside the rollout. Watch.
- **`/blog/best-padel-bags`** 8 → 0 — as called last week, one week of long-tail.
- **`laredo padel club`** 0 / 310 @ 9.7 and the club-name CTR gap generally — standing do-not-reopen list, with `padel court`, court-cost, `/padel-near/*`, club titles, the four broad racket guides.
- **Every other pre-August blog page** — SEO-DECAY-010's order; one refresh per run.
- **GEO / question-form queries** — 126 queries, 701 impressions, 3 clicks this week (627 / 3 last week). The shoes page owns four of the top six at positions 3.4–6.0 with zero clicks; whether PR #26's Q&A block changes that is the 12-14 read.
- **tsc errors in `src/lib/court-adapter.ts`** — `npx tsc --noEmit` reports 343 errors on `main` too; `npm run build` passes, so they are pre-existing and outside this loop's remit. Noted for Dito, not acted.

---

## 4b. Indexing queue

**Wave 1 — today, 6 requests.** The refreshed control guide first (so the 12-21 read is clean), then the four 11-30 clubs Google has not fetched in seven days, then the Westerly city page:

```
https://www.padelcourtsfinder.com/blog/best-padel-rackets-control
https://www.padelcourtsfinder.com/courts/tempo-heights
https://www.padelcourtsfinder.com/courts/social-district-houston
https://www.padelcourtsfinder.com/courts/smash-labs-racquet-club
https://www.padelcourtsfinder.com/courts/knickerbocker-country-club
https://www.padelcourtsfinder.com/rhode-island/westerly
```

**Wave 2 — only if wave 1 is done and quota remains, 3 requests.** Diablo, Phantom and Vitesse are "Discovered – currently not indexed" at 37–38 days. Two of them moved from "unknown" since 11-30, which is what a request looks like when Google then declines to crawl, so a second request is low-value; it is harmless if the quota is spare:

```
https://www.padelcourtsfinder.com/courts/diablo-padel
https://www.padelcourtsfinder.com/courts/phantom-padel
https://www.padelcourtsfinder.com/courts/vitesse-padel
```

**Do not request:** the 12-07 club batch (all three indexed within 2½ hours of the push), the other 14 clubs from 11-30 (indexed), `/blog/best-padel-rackets-intermediate`, `/blog/best-padel-shoes`, `/blog/padel-gifts` (all crawled 12-02 / 12-03), `/blog/padel-bandeja-explained` (11-24), the spin / lightweight / NOX / tennis-elbow guides and the Neuron review (one-card and one-sentence edits; the sitemap `lastmod` carries them), `/spotlight/*` (noindex). No new `src/app/**/page.tsx` since 11-30; the only new URLs are data-driven club pages.

**Sitemap:** three new club URLs since the 11-30 report plus refreshed dates on fifteen routes (this PR) and the 12-07 club batch. Resubmit `https://www.padelcourtsfinder.com/sitemap.xml` once.

---

## 5. Blockers and data caveats

- **December 2026 core update rolling for the whole measured week** (day 4–10 of the rollout, no end logged at run time). Every position and CTR comparison in this report carries it. The 28-day deltas combine the November and December updates against a wholly pre-update prior period.
- **GSC data through 12-04 in the 7-day read;** 12-05 (42 clicks) excluded as partial. Last week's 7-day baseline (457 / 28,585) did not move on re-pull.
- **PR #29 and PR #26 have two days of post-crawl data each** — both are judged 12-14, not here. PR #27 has one full week.
- **`padel christmas gifts` has zero impressions on 28 days**: the site is not in that result set at all, so no on-page change can be read against it. The gift read uses the generic gift queries instead.
- **No backlink visibility; Ahrefs retired** (standing): volume, SERP features and competitor columns in `rankings.csv` are blank. No competitive read of who took the positions the pre-August guides lost.
- **Prices on the refreshed control page are the ones in each racket's review** (checked by the weekly paid-links pass, most recently 12-01), per the convention PR #29 set; no store page was re-read for this PR.
- **Request Indexing remains a Dito click**; the URL Inspection API reads status only.
- **Worktree build note** (standing): APFS-clone `node_modules` (`cp -cR`) into the worktree; symlinks break Turbopack. Build 917 pages, `links:audit` 1,974 paid links, 0 unpaid, 0 missing `rel="sponsored"`.
- **Local `main` was three commits behind `origin/main` at run start** (Dito's 12-01 paid-links fix and the 12-07 club batch); pulled `--ff-only` before branching.
- The task file still says "drive GSC through Chrome"; the run used the service-account API. The 09-14 skill-file edits remain uncommitted — sixteenth run.

---

## 6. Next run checklist (2026-12-14)

1. **Status dashboard first:** has the December 2026 core update ended? If yes, the 12-14 reads are the first clean post-rollout week. Either way, measure; ship nothing from the SEO-DECAY-010 order unless the control page has been recrawled (then #3 teardrop + round).
2. **Site clicks:** 404 (series 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → 404), position 14.13. US 231. Cohorts: racket 95 @ 16.6, state 91 @ 10.0, courts 85 @ 14.8, city 64 @ 11.6, near 17, home 15, blog-other 14 @ 18.8, review 8 @ 15.9.
3. **SEO-DECAY-010 #1 (PR #29) — FULL JUDGEMENT:** `/blog/best-padel-rackets-intermediate` 4 / 242 @ 30.5, 28d 21 / 1,485 @ 18.1; `best padel racket for intermediate` 0 / 39 @ 39.9; `best padel rackets for intermediate players` 0 / 36 @ 33.4; `best intermediate padel racket` 0 / 12 @ 65.4; question query 0 / 6 @ 8.3 (28d 0 / 204 @ 5.7). Target: 28d toward 100 clicks, position toward 9.
4. **SEO-DECAY-010 #2 (this PR):** inspect `/blog/best-padel-rackets-control` — recrawled? Baselines in §4. Full judgement 12-21.
5. **SEO-CTR-008 — FIRST READ:** shoes 1 / 599 @ 22.7; `best padel shoes` 0 / 70 @ 49.1; `best padel shoes 2026` 0 / 40 @ 38.0; question queries 0 / 94 @ 3.4 etc. Does a Q&A block on a demoted page do anything?
6. **SEO-CANNIBAL-002 third read:** gift queries site-wide 0 / 205 @ 40.9; `padel gifts` 0 / 18 @ 44.9; `padel gifts for men` 0 / 20 @ 40.5; `padel gifts for her` 0 / 40 @ 43.3; page 0 / 231 @ 38.2. Decision: December is over for this page if still at 40.
7. **SEO-STRIKE-006 second read:** `bandeja padel` 2 / 69 @ 6.4; `bandeja` 0 / 107 @ 7.9; page 3 / 499 @ 7.1.
8. **SEO-CANNIBAL-003:** did Dito pick (a)/(b)/(c)? Guides 5 clicks/week, 28d 61.
9. **Indexing:** inspect the six wave-1 URLs (requested?); Diablo / Phantom / Vitesse; the 12-07 batch stays indexed?
10. **SEO-CONTENT-010/-009/-008:** 14 / 669 @ 7.2; 9 / 467 @ 7.9; 1 / 320 @ 11.2. Spin 23 / 753 @ 5.5. Wilson 5 / 345 @ 10.3.
11. **Watch:** `/california/los-angeles` 15 / 1,187 @ 9.8 (CTR 1.3%, third week down); `/california` 11 / 337 @ 22.5 (near-me impressions at 36–66); `/new-york` 46 / 1,409 @ 7.0; `/illinois/chicago` 3 / 278 @ 16.8; NOX 18K review 0 / 198 @ 35.9; `/state-of-us-padel-2026` 0 / 330 @ 7.3.
12. **Do not touch:** every other `/blog/*` page created before 2026-08-28 (one refresh per run, in §4 order), the club templates, `/padel-near/*`, court-cost, club titles, the `padel court` theory, `/blog/padel-gifts` content (Dito's), the city intro sentence (closed), anything in response to the December reshuffle.
