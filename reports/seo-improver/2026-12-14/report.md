# SEO Improver — weekly report, 2026-12-14

**PR this run:** [#32 — SEO-DECAY-010 #3: refresh the round and teardrop racket guides](https://github.com/justfiguringitout-ship-it/padel-courts-finder/pull/32), merged `622739a` (merge commit; content `171c656`, page dates `7e06a86`). Build 917 pages, `links:audit` 1,991 paid links, 0 unpaid.

**Property:** `sc-domain:padelcourtsfinder.com`
**Measured window:** 2026-11-14 → 2026-12-11 (28 days) vs 2026-10-17 → 2026-11-13 — the first 28-day window that is entirely after the November 2026 core update against one that is entirely before it
**Clean 7-day read:** 2026-12-05 → 2026-12-11 vs 2026-11-28 → 2026-12-04 (non-overlapping, both Saturday → Friday)
**Prior run:** 2026-12-07
**Data source:** Google Search Console HTTP API via `~/.claude/scripts/gsc_query.py`. Pulled 12-14 ~09:00 ET; data ran through 12-12 (60 clicks, Saturday, treated as partial and excluded from every comparison). Every pull used a limit above the row count returned (612 / 619 pages, 2,820 / 2,687 queries, 4,833 / 4,383 query×page rows for the 7-day reads; 5,335 / 5,316 queries and 10,388 / 10,616 query×page rows for the 28-day compare; a 29-day date×page pull of 11-14 → 12-12, 13,008 rows, for the daily cohort series). www and non-www rows merged per path. URL Inspection API for 19 URLs. One read of status.search.google.com. No browser use.

---

## 1. Executive summary

**Clicks 396 (−8, −2%)** on 32,209 impressions (flat), CTR 1.23% (from 1.26%), **position 13.30 (from 14.13)** — the first week since 11-14 that did not get worse, and the lowest click count in the series by a hair. The eleven-week series is 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → 404 → **396**. The 28-day view is the cleanest before/after of the November update the data will ever give: **1,677 clicks (−663, −28%)** on 125,271 impressions (−17%), position 13.09 (from 9.99). Mobile 253 (274), desktop 138 (128); US 210 (231), UK 32 (22).

**The week had one real winner and one real loser, both on page one.** `/blog/best-padel-rackets-advanced` (a September page) went 6 → **33 clicks** on 1,179 impressions (+164%), position 16.5 → 8.2, because `best padel rackets` moved it from 44 to **7.9** (6 clicks on 202 impressions); the women's guide (August) went 1 → 11 the same way (35.5 → 13.5). The spin guide, the site's strongest page for a month, went 23 → **6** on a held position (5.5 → 5.8) with impressions −22% and CTR 3.1% → 1.0%. Net, the racket cohort was +16 clicks and gained 2.7 places. The December 2026 core update still has no end logged (day 11–17 of the rollout in this window), and a **December 2026 spam update** ran 12-08 → 12-09 inside the window. Nothing here is a clean read.

**The reads that were due (§3):** the intermediate refresh (PR #29) is a **partial response** — impressions +63% week on week, the page 8 places better, every head term 2–20 places better, but the head terms are still at 32–46 and clicks are 5 a week against ~25 before the update; target not met, no third edit. The shoes Q&A block (PR #26) **grew question-form impressions 79% and won zero clicks**; the head term is still at 42, so SEO-CTR-008 closes as "not enough" and the shoes page goes into the refresh order. The gift guide moved 4–13 places on every gift query and took its first clicks ever, but it is still on page four with eleven days to Christmas. The bandeja heading gained another 4 places on `bandeja` and still has no clicks.

**Shipped:** SEO-DECAY-010 #3, the round and teardrop shape pages, in one PR (§4) — the gate I set on 11-30 (ship #3 only once the control page is recrawled) was **not met**, because the 12-07 indexing wave was not actioned and the control page's last crawl is still 11-29. I shipped anyway, for reasons recorded in §4; the short version is that the gate protected a reading that was already lost, each page is judged on its own queries, and the standing instruction is to ship.

**The single most important action (Dito, 8 clicks):** the indexing queue in §4b. The control refresh has been live for seven days and Google has not fetched it; the round and teardrop refreshes go live this morning. Without the Request Indexing clicks the 12-21 and 12-28 reads are empty and the refresh order stays blocked. Last week's wave was not clicked — that is the one thing that changed the plan this week.

---

## 2. Movement since last run

| Cohort | 7d clicks | Δ vs prior 7d | 7d impr (prior) | 7d CTR (prior) | 7d pos (prior) | pages w/ click (prior) | 28d clicks | Δ vs prior 28d | 28d pos (prior) |
|---|---:|---:|---|---|---|---|---:|---:|---|
| racket guides (broad + modifier) | 111 | **+16** | 5,758 (4,940) | 1.93% (1.92%) | **13.6 (16.3)** | 14 (15) | 401 | −149 | 14.7 (10.6) |
| state | 87 | −9 | 3,556 (3,819) | 2.45% (2.51%) | 9.4 (9.9) | 20 (16) | 399 | −16 | 8.6 (7.6) |
| `/courts/*` | 75 | −10 | 10,398 (10,083) | 0.72% (0.84%) | 15.8 (14.8) | 47 (49) | 300 | **−182** | 13.2 (9.7) |
| city | 56 | −8 | 5,979 (5,623) | 0.94% (1.14%) | 11.9 (11.6) | 21 (22) | 285 | −42 | 10.7 (10.0) |
| `/blog/*` other (how-to, city guides) | 20 | +6 | 3,695 (3,650) | 0.54% (0.38%) | 17.9 (19.2) | 10 (7) | 64 | **−210** | 17.6 (10.9) |
| `/padel-near/*` | 16 | −1 | 394 (411) | 4.06% (4.14%) | 8.2 (8.8) | 10 (16) | 82 | +17 | 7.6 (7.5) |
| homepage | 14 | −1 | 821 (780) | 1.71% (1.92%) | 10.7 (11.0) | 1 | 57 | −10 | 9.7 (7.8) |
| `*-review` | 14 | +6 | 1,059 (1,127) | 1.32% (0.71%) | 15.4 (15.9) | 9 (6) | 55 | −85 | 13.3 (8.7) |
| other (`/search`, `/get-started/*`, `/state-of-us-padel-2026`) | 4 | −8 | 1,947 (2,663) | 0.21% (0.45%) | 19.9 (20.1) | 34 | +14 | 17.5 (14.9) |

Same cohort classifier as 11-30 and 12-07 (the prior-week numbers differ from last week's report by a click or two per cohort: GSC's late backfill, and the 11-28 → 12-04 window is now 406 page-level clicks, was 404). The 28-day column is the November update in full: the pre-August blog pages (`/blog/*` other −210, reviews −85, racket guides −149) and the club pages (−182) carry almost all of the −663.

### Daily clicks by cohort

| Date | racket | courts | state | blog-other | city | review | home | near | site pos | racket impr | blog-other impr |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 12-05 Sat | 4 | 7 | 13 | 2 | 8 | 3 | 2 | 3 | 15.6 | 681 | 516 |
| 12-06 Sun | 10 | 10 | 12 | 4 | 6 | 2 | 2 | 3 | **16.6** | 644 | 536 |
| 12-07 Mon | 14 | 18 | 13 | 8 | 12 | 3 | 3 | 4 | 14.3 | 834 | 543 |
| 12-08 Tue | 18 | 14 | 15 | 2 | 8 | 1 | 1 | 0 | 12.5 | 913 | 512 |
| 12-09 Wed | 19 | 7 | 11 | 1 | 7 | 1 | 2 | 1 | 14.9 | 952 | 496 |
| 12-10 Thu | 20 | 15 | 15 | 1 | 12 | 2 | 3 | 2 | 12.9 | 846 | 518 |
| 12-11 Fri | 26 | 4 | 8 | 2 | 3 | 2 | 1 | 3 | 13.4 | 888 | 574 |
| 12-12 Sat (partial) | **31** | 1 | 12 | 2 | 7 | 3 | 2 | 2 | 13.7 | **1,032** | 572 |

The racket cohort climbed every day of the week, 4 → 26, and the partial Saturday is already its best day since the update; racket impressions rose from the 600s to 900–1,000 a day over the same days. That is the advanced guide arriving on page one for `best padel rackets` (below), not the shipped refreshes — the intermediate guide contributed 5 clicks and the control guide 4. The club cohort did the opposite, 18 → 4 → 1 across the week, which is the low-CTR, high-impression club-name queries sliding a few places (`laredo padel club` 0 / 133 @ 8.9, M Padel Cincinnati 7.7 → 14.4). The spam update (12-08 → 12-09) sits in the middle of both series and I cannot separate it from the core update.

### Blog pages, 7d this week vs prior (impression ratio ≥ 0.8 = held)

| Page | 7d clicks (prior) | Impr ratio | Pos (prior) | 28d clicks (prior) |
|---|---|---:|---|---|
| `/blog/best-padel-rackets-advanced` | **33 (6)** | **2.64** | **8.2 (16.5)** | 48 (20) |
| `/blog/best-lightweight-padel-rackets` | 20 (14) | 0.93 | 7.2 (7.2) | 72 (65) |
| `/blog/best-padel-rackets-women` | **11 (1)** | **2.47** | **13.5 (35.5)** | 17 (7) |
| `/blog/best-padel-rackets-tennis-elbow` | 11 (17) | 0.82 | 6.2 (6.7) | 59 (71) |
| `/blog/best-padel-rackets-spin` | **6 (23)** | **0.78** | 5.8 (5.5) | 68 (35) |
| `/blog/best-nox-padel-rackets` | 5 (9) | 0.92 | 9.2 (7.9) | 41 (26) |
| `/blog/best-padel-rackets-intermediate` | 5 (4) | **1.63** | **22.1 (30.5)** | 12 (95) |
| `/blog/padel-gifts` | 4 (0) | 0.85 | 35.0 (38.2) | 6 (0) |
| `/blog/best-padel-rackets-tennis-players` | 4 (0) | 0.87 | 7.7 (8.0) | 7 (9) |
| `/blog/best-padel-rackets-control` | 4 (4) | 1.09 | 7.6 (11.0) | 21 (101) |
| `/blog/best-padel-shoes` | 3 (1) | 1.29 | 18.9 (22.7) | 6 (35) |
| `/blog/best-budget-padel-rackets` | 3 (1) | 1.12 | 12.9 (11.2) | 15 (25) |
| `/blog/best-wilson-padel-rackets` | 3 (5) | 0.97 | 9.1 (10.3) | 10 (13) |
| `/blog/wilson-optix-v1-review` | 3 (2) | 0.88 | 5.4 (7.3) | 11 (12) |
| `/blog/best-round-padel-rackets` | 3 (1) | 1.15 | 13.7 (20.3) | 6 (9) |
| `/blog/babolat-contact-review` | 3 (1) | 1.10 | 10.2 (10.3) | 8 (9) |
| `/blog/bullpadel-neuron-review` | 2 (0) | 1.42 | 15.4 (12.7) | 7 (1) |
| `/blog/padel-positioning-guide` | 2 (1) | 1.02 | 8.7 (12.5) | 5 (37) |
| `/blog/best-teardrop-padel-rackets` | 2 (4) | 0.89 | 31.4 (29.7) | 13 (41) |
| `/blog/best-padel-clubs-phoenix` | 2 (4) | 1.44 | 19.3 (17.4) | 6 (33) |
| `/blog/padel-court-dimensions` | 1 (3) | **0.76** | 10.1 (9.8) | 7 (5) |
| `/blog/padel-scoring-explained` | 1 (0) | **0.68** | 9.8 (9.3) | 4 (1) |
| `/blog/best-padel-rackets-2026` | 1 (2) | 0.94 | 44.0 (45.5) | 6 (10) |
| `/blog/wilson-bela-v3-review` | 1 (1) | 0.82 | 11.9 (8.3) | 7 (24) |
| `/blog/padel-bandeja-explained` | **0 (3)** | 1.00 | **6.3 (7.1)** | 7 (7) |
| `/blog/best-padel-rackets-beginners` | 0 (2) | 1.30 | 40.3 (58.8) | 4 (14) |
| `/blog/padel-court-cost` | 0 (0) | 0.87 | 27.9 (27.5) | 0 (5) |
| `/blog/best-padel-bags` | 0 (0) | 1.09 | 28.1 (24.1) | 8 (12) |
| `/blog/best-padel-rackets-power` | 0 (2) | 0.81 | 30.7 (25.0) | 2 (9) |
| `/blog/nox-at10-genius-18k-review` | 0 (0) | **0.59** | **41.1 (35.9)** | 1 (43) |
| `/blog/padel-vs-pickleball` | 0 (0) | 1.53 | 18.0 (26.1) | 0 (0) |
| `/blog/wilson-blade-elite-v2-review` | 0 (1) | 0.94 | 8.6 (16.8) | 6 (11) |
| `/blog/best-padel-clubs-chicago` | 0 (1) | 1.46 | 8.7 (14.2) | 2 (28) |

The held-vs-collapsed split is now a 28-day fact rather than a weekly one: every page created or rewritten from 08-28 on is at or above its pre-update 28 days (advanced 48 vs 20, lightweight 72 vs 65, spin 68 vs 35, NOX 41 vs 26, women 17 vs 7); every pre-August page is at a tenth to two-thirds (intermediate 12 vs 95, control 21 vs 101, teardrop 13 vs 41, shoes 6 vs 35, NOX 18K review **1 vs 43**, beginners 4 vs 14, positioning 5 vs 37). The exception this week is the spin guide, a September page, which lost 17 clicks on a held position; one week, watch. The NOX 18K review is now the most collapsed page on the site, 627 impressions at 41 with one click in 28 days.

### Biggest 7-day page movements

| Page | Clicks | Δ | Impr | Pos (prior) | Note |
|---|---:|---:|---:|---|---|
| `/blog/best-padel-rackets-advanced` | 33 | **+27** | 1,179 | 8.2 (16.5) | `best padel rackets` 6 / 202 @ 7.9 (0 / 16 @ 44.4); `best padel rackets for advanced players` 1 / 96 @ 7.6 (17.8); `best padel racket` 0 / 77 @ 14.2 (36.0) |
| `/blog/best-padel-rackets-women` | 11 | **+10** | 329 | 13.5 (35.5) | `best padel rackets for women` 0 / 16 @ 22.0 (38.6); `best padel racket for women 2026` 0 / 11 @ 21.3 (38.3); the clicks are long-tail |
| `/courts/patl-kirkland` | 9 | +9 | 49 | 5.5 (—) | first week with data |
| `/blog/best-lightweight-padel-rackets` | 20 | +6 | 622 | 7.2 (7.2) | impressions −7%, CTR 2.1% → 3.2% |
| `/courts/open-gate-padel-club` | 5 | +5 | 41 | 8.8 (—) | first week with data |
| `/connecticut` | 7 | +5 | 119 | 6.5 (6.8) | |
| `/california/los-angeles` | 19 | +4 | 1,282 | 10.4 (9.8) | CTR back to 1.5% from 1.3%; `padel los angeles` 2 / 76 @ 5.1 (0 / 71 @ 8.5) |
| `/blog/padel-gifts` | 4 | +4 | 196 | 35.0 (38.2) | first clicks ever on the rebuilt page (§3) |
| `/blog/best-padel-rackets-tennis-players` | 4 | +4 | 138 | 7.7 (8.0) | |
| `/blog/best-padel-rackets-spin` | 6 | **−17** | 588 | 5.8 (5.5) | impressions −22% (753 → 588), CTR 3.1% → 1.0%; `best padel racket for spin` 0 / 10 @ 4.7 (0 / 25 @ 6.3); every spin query lost impressions, none lost position |
| `/california` | 3 | −8 | 310 | 12.4 (22.5) | last week's near-me impressions at 36–66 are gone (`padel courts near me` 0 / 24 @ 14.0 vs 0 / 40 @ 36.0) — the reshuffle unwinding, as predicted; `padel california` 1 / 16 @ 5.6 held |
| `/courts/m-padel-cincinnati` | 1 | −8 | 38 | **14.4 (7.7)** | last week's top club page, seven places worse on fewer impressions |
| `/blog/best-padel-rackets-tennis-elbow` | 11 | −6 | 314 | 6.2 (6.7) | impressions −18% on a half-place gain |
| `/get-started/glossary` | 0 | −5 | 527 | 8.0 (7.8) | `padel terms` 0 / 21 @ 6.0 (1 / 29 @ 4.7) |
| `/nevada/las-vegas` | 1 | −5 | 105 | 16.0 (10.8) | |
| `/blog/best-nox-padel-rackets` | 5 | −4 | 429 | 9.2 (7.9) | |
| `/courts/m-padel-minneapolis` | 2 | −4 | 96 | 9.2 (6.9) | |
| `/texas/houston` | 0 | −3 | 446 | 12.6 (11.4) | `padel houston` 0 / 70 @ 8.8 (2 / 64 @ 5.9) |

### Tracked keywords (`rankings.csv`, 97 rows, 28d position vs prior 28d)

18 gained · 17 flat · 59 lost · 2 new · 1 dropped. The 28-day windows are now wholly post- and pre-update, so this is the November update's scorecard. Seeds: `padel courts near me` 10.0 (5.7), 49 clicks (52), the homepage's share 4 / 304 @ 7.2 and the 7-day read **15 / 269 @ 5.9** (7 / 326 @ 16.8) — the best week for the term since the update; `padel near me` 7.8 (5.7), 29 (54); `padel court near me` 8.3 (7.5), 18 (9); `best padel racket` 31.0 (32.9) on 241 impressions (106) — the advanced guide now takes 173 of them at 28.6; `best padel racket for beginners` 60.7 (20.7); `padel court cost` 34.6 (14.6); `padel vs pickleball` 18.5 (28.6); `indoor padel courts` 23.2 (11.8); `what is padel` and `padel racket review` have no rows. Gains: `best padel rackets` 17.9 (30.6) on 298 impressions with 6 clicks (0); `who makes lightweight shoes for competitive padel?` 4.1 (8.1) on 414; `padel court dimensions` 12.0 (18.2) on 243; `how to play padel` 34.1 (44.1); `padel vs pickleball` +10.1 on 38 impressions. Losses, all pre-August content or directory head terms: `nox at10 genius 18k` 62.4 (18.6), `best padel rackets for beginners` 70.8 (28.4), `best beginner padel racket` 61.5 (20.4), `best intermediate padel racket` 52.2 (11.1), `best padel racket for beginners` 60.7 (20.7), `best padel shoes` 46.1 (16.4), `best padel rackets 2026` 49.8 (20.6), `padel gifts for her` 40.0 (11.5), `best padel racket for intermediate` 39.3 (12.8), `padel court construction cost` 41.3 (16.9), `best padel rackets for intermediate players` 32.8 (9.6). `padel` itself: 790 impressions against 1,726 — the broad head term is shown less than half as often, and that is most of the 28-day impression loss.

---

## 3. Did last week's changes work

| ID | Status | Verdict |
|---|---|---|
| **SEO-DECAY-010 #1** (intermediate refresh, PR #29, `c4de8b0`, crawled 12-02) | **Full judgement: partial response, target not met** | Page 7d **5 / 395 @ 22.1** (4 / 242 @ 30.5): impressions +63%, eight places better, one more click. 28d 12 / 1,115 @ 25.8 against 95 / 3,464 @ 9.0 pre-update. Head terms, 7d: `best padel racket for intermediate` 0 / 52 @ 33.8 (39.9); `best padel rackets for intermediate players` 0 / 37 @ 31.6 (33.4); `best intermediate padel racket` 1 / 25 @ 45.6 (65.4); `intermediate padel rackets` 0 / 17 @ 66.9 (71.8); `best padel racket for intermediate 2026` 0 / 9 @ 56.1 (57.0); the question query `what is the best padel racket for intermediate players?` 0 / 39 @ 6.3 (0 / 6 @ 8.3), six times the impressions. Every term is better than a week ago by 2 to 20 places and every term is still three to four times worse than before the update. The target was 28d toward 100 clicks and position toward 9; the page is at 12 and 26. Nine days of post-crawl data inside a rollout is not a verdict, but it is enough to say the refresh did not snap the page back the way the gift rebuild snapped into the index. **No third edit.** Re-read 12-28 (four weeks post-crawl); if the head terms are still above 25 then, the remaining lever is off-page (an internal-link audit of which pages link to the guide and with what anchor), not more content |
| **SEO-DECAY-010 #2** (control refresh, PR #30, `1ba5ac6`, live 12-07) | **Not crawled** — last crawl 2026-11-29, eight days before the PR | Page 7d 4 / 134 @ 7.6 (4 / 123 @ 11.0); 28d 21 / 658 @ 8.2 (101 / 2,585 @ 7.3). `best padel racket for control` 0 / 8 @ 6.0 (18.0); `best control padel racket` 1 / 4 @ 7.0 (8.8); the new FAQ question `what is the best control padel racket` has no impressions. The 3.4-place gain is the old page: Google has not seen the refresh. The 12-07 indexing wave was not actioned (every URL in it is in the same state or worse, §4b). The 12-21 judgement slides to **two weeks after whatever day the crawl lands**; the control URL goes to the top of today's wave again |
| **SEO-CTR-008** (shoes Q&A block, PR #26, crawled 12-02) | **First read: not enough. CLOSED; the page joins the refresh order as #4** | Page 7d 3 / 774 @ 18.9 (1 / 599 @ 22.7): impressions +29%, four places, two more clicks. 28d 6 / 2,338 @ 21.5 (35 / 4,265 @ 11.7). The question-form queries the block targets: `who makes lightweight shoes for competitive padel?` 0 / **120** @ 3.8 (0 / 94 @ 3.4), `what are the most comfortable padel shoes under $150?` 0 / 74 @ 2.8 (0 / 32 @ 3.4), `who makes the most durable padel shoes?` 0 / 71 @ 5.0 (0 / 3 — new), `what are the best padel shoes for intermediate players?` 0 / 70 @ 4.9 (0 / 41 @ 5.4), `where to find padel shoes with reinforced toes?` 0 / 34 @ 6.1 (0 / 36 @ 4.7): **369 question-form impressions at positions 3–6, up 79%, zero clicks**, same as every week since the queries appeared. The head terms: `best padel shoes` 1 / 83 @ 42.2 (0 / 70 @ 49.1), `best padel shoes 2026` 1 / 55 @ 38.7 (0 / 40 @ 38.0). The block does what it was predicted to do in the 11-09 report (feed the fan-out) and nothing more; the page's problem is the November demotion of the whole page, which only the refresh order addresses. Keep the block (it costs nothing), refresh the page: three picks, compare table, buyable-today rule, in the template PR #29–#32 established |
| **SEO-CANNIBAL-002** (gifts: rebuild + internal links from four guides, PR #30 `e42669f`) | **Third read: moved, not enough. December is over for this page** | Page 7d **4 / 196 @ 35.0** (0 / 231 @ 38.2); 28d 6 / 700 @ 35.8. Gift queries site-wide **2 / 220 @ 36.6** (0 / 205 @ 40.9); 28d 2 / 741 @ 39.4. `padel gifts` 1 / 31 @ 36.7 (0 / 18 @ 44.9); `padel gifts for men` 1 / 19 @ 32.8 (0 / 20 @ 40.5); `padel gifts for him` 0 / 14 @ 29.5 (0 / 32 @ 42.4); `padel gifts for her` 0 / 43 @ 35.6 (0 / 40 @ 43.3); `gifts for padel players` 0 / 9 @ 39.4 (47.8); `padel gift ideas` 0 / 14 @ 39.2 (47.8); `padel christmas gifts` still zero impressions on 28 days. Four to thirteen places better on every gift query in one week and the first clicks the rebuilt page has ever had. The decision rule was "still at 40 → sits out December"; it is at 30–37, which changes nothing with eleven days left: page four does not sell gifts. **Attribution:** of the four guides that got the gift card, only the NOX guide has been crawled since the PR (12-12); spin (12-01), tennis elbow (11-28) and lightweight (11-17) have not, so at most one of the four links has been seen. The move is more likely the spam update (12-08 → 12-09) or the core update than the links. January plan stands: a title aimed at the queries Google actually shows it for (`padel gifts for him` / `for men` / `for her`), decided on the 01-11 read when the season noise is gone |
| **SEO-STRIKE-006** (bandeja question heading, PR #27, crawled 11-24) | **Second read: position up again, clicks zero. Next lever is the title (SEO-CTR-009, §4)** | Page 7d **0 / 499 @ 6.3** (3 / 499 @ 7.1). `bandeja` 0 / 163 @ **4.1** (0 / 107 @ 7.9), impressions +52%; `bandeja padel` 0 / 73 @ 6.4 (2 / 69 @ 6.4); `padel bandeja` 0 / 20 @ 7.2 (7.8); `what is bandeja` 0 / 6 @ 8.0 (8.2); `what is a bandeja beater?` 28d 1 / 199 @ 4.2 (a question-form query that did not exist in the prior 28 days). 28d: `bandeja` 0 / 582 @ 7.4 (0 / 495 @ 8.7); `bandeja padel` 2 / 323 @ 6.9 (2 / 249 @ 7.8); page 7 / 2,532 @ 6.7 (7 / 1,884 @ 7.6). Three weeks post-crawl the heading has coincided with +1.3 places on `bandeja` and +0.9 on `bandeja padel` over 28 days while the site lost 3 places, and with 0.28% CTR on 2,532 impressions at position 6.7. The striking-distance lever has done what it can; the page is on page one and nobody clicks it. That is a title problem (or an AI-overview problem I cannot see from here). Hold the heading; the title/meta test is written up as SEO-CTR-009 in §4 for next run |
| **SEO-CANNIBAL-003** (22 city-guide posts vs city pages) | **Awaiting Dito's pick** | Guides 9 clicks this week (5), 28d 19 (163). The Tucson guide took 4 of the 9 on 19 impressions at 32.5; West Palm Beach 1 / 165 @ 7.8 (0 / 9 — a new query cluster arrived). `padel chicago` 28d 0 / 99 @ 9.3, split 91 impressions to `/illinois/chicago` at 9.5 and 8 to the guide at 6.5 — the guide now outranks the city page on fewer impressions, zero clicks on either. Option (a) from 11-23 stands. Nothing built until he picks |
| **SEO-INDEX** (club rule; stragglers; the 12-07 wave) | **Wave NOT actioned; rule holds for the fresh batch** | The six 12-07 URLs: control guide last crawl 11-29 (unchanged); TEMPO Heights "unknown" → "Discovered – currently not indexed"; Social District Houston "unknown" (unchanged); Smash Labs "Discovered" (unchanged); Knickerbocker "Discovered" → "unknown"; `/rhode-island/westerly` "unknown" (unchanged). One moved forward, one moved back, four unchanged, and the one blog URL — which Google fetches within two days of a request every time — was not fetched. That is what an un-clicked wave looks like. Diablo "Discovered", Phantom and Vitesse "unknown" at 44–45 days. Dito's 12-10 Bethesda data edit: the page was crawled 12-09, the day before the edit, and is indexed; the sitemap `lastmod` carries it. **12-14 club batch** (`d1558b0` + `028ab79`, pushed 08:58 ET during this run, from the club-finder loop): seven new clubs plus the PadelCo Wellington rename, all eight URLs 200 on www at 09:10 ET; too fresh to inspect — the 12-07 batch was indexed within 2½ hours unaided, so they are wave 2 only if still missing tomorrow |
| **SEO-CONTENT-010 / -009 / -008** (lightweight, NOX, budget) | Held | 20 / 622 @ 7.2 (14 / 669 @ 7.2); 5 / 429 @ 9.2 (9 / 467 @ 7.9); 3 / 357 @ 12.9 (1 / 320 @ 11.2). 28d 72 / 41 / 15. Spin (closed) **6 / 588 @ 5.8** (23 / 753 @ 5.5) — see §2; one week. Tennis elbow 11 / 314 @ 6.2 (17 / 385 @ 6.7), 28d 59. Wilson 3 / 333 @ 9.1 (5 / 345 @ 10.3). Advanced (SEO-CONTENT, September) 33 / 1,179 @ 8.2 — the week's winner |
| **SEO-DECAY-004 / -007 / -005** (beginners, 2026 guide, NOX 18K review) | Record | Beginners 0 / 384 @ 40.3 (2 / 296 @ 58.8), 28d 4 (14); 2026 guide 1 / 144 @ 44.0 (45.5), 28d 6 (10); NOX 18K review **0 / 117 @ 41.1** (0 / 198 @ 35.9), 28d **1 (43)**, impressions −41% on top of the position loss. The 18K review is #5 in the refresh order (after shoes), and now the most collapsed page on the site; the January year-swap plan stands with the refresh attached |
| **SEO-DECAY-006** (city intro sentence, closed 11-30) | Closed; record | Cohort 56 / 5,979 @ 11.9 / 0.94% (64 / 5,623 @ 11.6 / 1.14%): a fourth week down on CTR. Not reopened |
| **Dito's 10-31 content** | Impressions down, CTR flat | Dimensions 1 / 492 @ 10.1 (3 / 645 @ 9.8), `padel court dimensions` 0 / 52 @ 16.3 (1 / 144 @ 9.9) — the 28d read is still +193 impressions on the term; scoring 1 / 218 @ 9.8 (0 / 319 @ 9.3); glossary 0 / 527 @ 8.0 (5 / 637 @ 7.8), 28d 13 (5); `/blog/padel-vs-pickleball` 0 / 72 @ 18.0 (0 / 47 @ 26.1), eight places better on more impressions, still no click in 28 days |
| **Club-page cohort** | Clicks down, position down | 75 (−10), 47 pages with a click, impressions +3%, position 14.8 → 15.8, CTR 0.72%. Top pages: Cascadia 10 / 58 @ 5.2, PATL Kirkland 9 / 49 @ 5.5 (new), Open Gate 5 / 41 @ 8.8 (new); M Padel Cincinnati 9 → 1. Club-name queries: `laredo padel club` 0 / 133 @ 8.9 (0 / 176 @ 10.2), `padel x miami` 0 / 63 @ 8.8 (2 / 111), `padeland` 0 / 35 @ 9.5. 28d 300 (482) |

**Confounders this week.** The December 2026 core update, rolling all seven days (day 11 to day 17; no end logged at run time), **plus the December 2026 spam update, 12-08 08:29 → 12-09 12:45 UTC**, fully inside the window. Site-side inside the window: PR #30 (control refresh + gift cards, live 12-07, control page not crawled, one of the four gift-card pages crawled) and Dito's 12-10 Bethesda hours edit. After the window: this run's PR #32 and the 12-14 club batch (eight URLs). PR #31 (`robots.txt`: named AI search and training crawlers, opened 12-07 from Dito's cloud session) is still **open and unmerged**; nothing in it touches ranking. Nothing touched `/courts/*` templates, canonicals or `next.config.ts` beyond the one redirect for the PadelCo rename.

---

## 4. This week's improvements

### SEO-DECAY-010 — core-update refresh order: #3 round + teardrop *(SHIPPED — see PR at top)*

**The gate, and why I went through it.** The 11-30 rule was "ship #3 only once the control page is recrawled, so two refreshes are never unread at once". The control page has not been crawled because the 12-07 wave was not clicked, not because Google declined. Three things made me ship anyway: (1) the reading the gate protected is already lost — the control page will be judged two weeks after whatever day it is crawled, whatever else ships today; (2) each refreshed page is judged on its own queries, so a third unread page does not muddy the other two; (3) the standing instruction for this loop is to ship the in-scope recommendation in the same run, and these two pages were the in-scope recommendation for the second week running. The gate was mine, the instruction is Dito's. What I kept: one PR, one revertible merge commit, titles / meta titles / H1s unchanged on both pages (the teardrop head term still ranks 7.7), and every number copied from a review rather than re-stated. Recorded so the 12-28 read can hold me to it.

**Evidence.** Teardrop: 28d **13 / 460 @ 28.3** against 41 / 1,091 @ 9.5 before the update; `best teardrop padel racket` 6 / 74 @ 7.7 (held — the clicks the page still gets are all this term), `teardrop padel racket` 0 / 82 @ **59.5** (20.3), `teardrop head shape padel rackets` 0 / 48 @ 61.1. Round: 28d 6 / 421 @ 15.4 (9 / 388 @ 12.0); `round padel rackets` 0 / 138 @ 25.5, `best round padel racket` 1 / 48 @ 11.4 (8.6). Both pages were two-pick pages dated July 31, and the round page's #1 pick (the NOX ML10 Pro Cup) has not been sold by a US store since October — the same problem the intermediate and control refreshes fixed.

**Change shipped** (content `171c656`, page dates `7e06a86`):
- **Round:** four picks sold by a US store today, ranked by overall review score with control then comfort as tie-breaks — Wilson Optix V1 (7.7, 9 / 10 / 4), HEAD Extreme Evo (7.3, 8 / 9 / 5), Babolat Contact (7.0, 8 / 9 / 4), Adidas Adipower CTRL Multiweight 3.3 (7.0, 7 / 8 / 6; scores from the budget guide, it has no review page). The ML10 is the honourable mention with its review link and NOX's euro price, no store link. Compare table, provenance note, "How we ranked", "Which round racket is right for you", sticky pick bar, shared disclosure, five FAQs (the "best round racket" answer now names a buyable racket; new "Why is the ML10 not a pick any more?"), FAQPage / Article (`dateModified` 2026-12-14) / ItemList schema.
- **Teardrop:** three picks, which is every teardrop or teardrop-leaning racket reviewed on the site, ranked by overall score with power then true-teardrop-over-hybrid as tie-breaks — NOX AT10 Genius 18K (7.3, 7 / 8 / 7), Bullpadel Neuron 2025 (7.3, 7 / 8 / 7, hybrid, new on this page), Wilson Blade Elite V2 (7.0, 7 / 7 / 7, Amazon Japan import, as before). Same template; the FAQ adds "What is a hybrid padel racket, and why is one on a teardrop list?" and corrects the old claim that "most of the intermediate guide's picks are teardrops" to the three that actually top that guide.
- Blog index excerpts, dates and read times; sitemap page dates for both routes and `/blog`. Cross-references checked: the NOX guide ("top pick in our teardrop guide"), the Wilson and spin guides ("one of the picks in our teardrop guide") and the Optix review ("ranks them all") all remain true.

**Baselines for the read** (7d / 28d): teardrop page 2 / 119 @ 31.4 and 13 / 460 @ 28.3; `best teardrop padel racket` 0 / 16 @ 9.4 and 6 / 74 @ 7.7; `teardrop padel racket` 0 / 26 @ 59.8 and 0 / 82 @ 59.5; round page 3 / 139 @ 13.7 and 6 / 421 @ 15.4; `round padel rackets` 0 / 38 @ 26.2 and 0 / 138 @ 25.5; `best round padel racket` 1 / 17 @ 9.1 and 1 / 48 @ 11.4. **Expected effect:** impressions back toward the pre-update level (teardrop ~1,100 / 28d) with the head terms holding page one, clicks toward 40 / 28d on teardrop and 15 on round. Judged two weeks after the crawl, which needs the §4b request; if neither page is recrawled by 12-21, both go back in the queue and nothing else from the order ships.

**Next in order:** #4 the shoes page (SEO-CTR-008 closed above; 28d 6 / 2,338 @ 21.5, head term at 42) — next run, with the Q&A block kept; then #5 the NOX 18K review (1 / 627 @ 32.2) with the January year-swap; then beginners / 2026 guide in January. One page per run from here; the control-crawl gate is replaced by this rule: **if any refreshed page is still uncrawled 14 days after its PR, stop shipping refreshes until it is**, because at that point the indexing clicks, not the content, are the constraint.

### SEO-CTR-009 — bandeja title and meta *(NEXT RUN, pre-committed)*

**Evidence.** §3: page one for 28 days (`bandeja` 582 impressions @ 7.4, `bandeja padel` 323 @ 6.9), 0.28% CTR, 0 clicks this week on 499 impressions at 6.3. The heading (SEO-STRIKE-006) has gained position twice; nothing has gained clicks. Current title: "Bandeja in Padel: What It Is and How to Hit It" (Dito's 10-31 rewrite). **Proposed title:** "Bandeja in Padel: How to Hit It Step by Step (and Bandeja vs Víbora)" — the two things the page has that the ranking competitors (video and dictionary results) do not, in the title. **Proposed meta:** "A bandeja is padel's sliced overhead that answers a lob and keeps you at the net. Grip, contact point, where to aim, the five mistakes everyone makes, drills, and how it differs from the víbora and the smash." H1 unchanged. **Trigger:** ship 12-21 if `bandeja padel` is still ≤ 8 and the page has ≤ 2 clicks in the 12-12 → 12-18 week; skip if the core update's end moves the page off page one, because then it is a position problem again. **Expected effect:** CTR from 0.3% toward 1% on ~600 impressions a week = 4–6 clicks a week. Confounder: a title change can move position too; the heading read is done, so that is acceptable.

### SEO-CANNIBAL-002 — gifts *(SIT OUT DECEMBER; January title)*

Moved 4–13 places, first clicks, still page four with eleven days to go. No edit now: a title change crawled on 12-17 at the earliest cannot rank by 12-25. The January plan: on the 01-11 read, retitle toward the queries the page actually shows for — `padel gifts for him`, `padel gifts for men`, `padel gifts for her` (28d 73 / 70 / 21 impressions on the page) — and drop the Christmas framing the page never ranked for (`padel christmas gifts`: zero impressions in 56 days).

### SEO-CANNIBAL-003 — city guides *(DECISION FOR DITO, P2)*

Unchanged from 11-23: option (a) — rewrite the seven guides with ≥ 8 pre-update clicks (Phoenix, Chicago, Miami, San Francisco, New Jersey, Dallas, Atlanta) as editorial rankings and 301 the fifteen sub-5-click ones to their twin or state page. The cohort is at 19 clicks / 28d against 163. Needs his yes on the split before anything is built.

### Not acted, on purpose

- **`/blog/best-padel-rackets-advanced` and `-women`** — the week's two biggest gains, both inside a rollout. Nothing is touched on a page that just arrived on page one; the 12-21 read says whether `best padel rackets` at 7.9 holds.
- **`/blog/best-padel-rackets-spin` 23 → 6** — one week of fewer impressions at a held position, during a spam update. Watch; if the 12-21 read is still under 10 clicks on under 650 impressions, diagnose (the gift card added 12-07 is the only site-side change, and the page has not been crawled since 12-01).
- **`/california` and the near-me reshuffle** — unwound on its own, as called last week. `/search` 2 / 297 @ 33.0 (1 / 551 @ 39.1).
- **`/california/los-angeles`** — CTR back to 1.5% from 1.3%; the three-week erosion stopped on its own. Watch stays.
- **`laredo padel club`, `padel court`, court-cost, `/padel-near/*`, club titles, the four broad racket guides** — standing do-not-reopen list. The club cohort's 18 → 1 daily slide is club-name queries moving a few places inside the rollout.
- **`/blog/padel-court-dimensions`** — 1,902 impressions / 28d at 9.4 with 0.37% CTR looks like a title job, but the title already carries the numbers ("Padel Court Dimensions in Feet and Meters (FIP Specs)") and the meta leads with "65.6 x 32.8 ft (20 x 10 m)". The click is being answered on the results page. Not a page problem I can fix with text.
- **PR #31 (robots.txt AI crawlers)** — Dito's, open since 12-07, not this loop's to merge. Noted so it is not forgotten.
- **GEO / question-form queries** — site-wide 688 impressions, 1 click this week (443 / 0); 28d 1,931 / 4. The shoes page owns the top five at positions 3–6 with zero clicks. Closed as a click source above; it stays a visibility line in this table only.
- **tsc errors in `src/lib/court-adapter.ts`** — pre-existing on `main`, build passes, outside this loop's remit.

---

## 4b. Indexing queue

**Wave 1 — today, 8 requests.** The three refreshed guides first (the control page has waited seven days; round and teardrop went live with PR #32 at ~09:40 ET, verified), then the five 12-07 stragglers:

```
https://www.padelcourtsfinder.com/blog/best-padel-rackets-control
https://www.padelcourtsfinder.com/blog/best-round-padel-rackets
https://www.padelcourtsfinder.com/blog/best-teardrop-padel-rackets
https://www.padelcourtsfinder.com/courts/tempo-heights
https://www.padelcourtsfinder.com/courts/smash-labs-racquet-club
https://www.padelcourtsfinder.com/courts/social-district-houston
https://www.padelcourtsfinder.com/courts/knickerbocker-country-club
https://www.padelcourtsfinder.com/rhode-island/westerly
```

**Wave 2 — tomorrow, only the ones still not indexed, up to 8.** The 12-14 club batch (pushed 08:58 ET today; the 12-07 batch indexed itself within 2½ hours, so most of these should not need a click — inspect first, request only the ones still "unknown" or "Discovered"):

```
https://www.padelcourtsfinder.com/courts/long-point-social-club
https://www.padelcourtsfinder.com/courts/faraway-sag-harbor
https://www.padelcourtsfinder.com/courts/pickle-juice-ventnor-heights
https://www.padelcourtsfinder.com/courts/paradise-valley-country-club
https://www.padelcourtsfinder.com/courts/apex-padel-club
https://www.padelcourtsfinder.com/courts/padel-mke-menomonee-valley
https://www.padelcourtsfinder.com/courts/padel-up-costa-mesa
https://www.padelcourtsfinder.com/courts/padelco-wellington
```

**Do not request:** Diablo / Phantom / Vitesse (requested 11-30, declined; 44–45 days, "Discovered" / "unknown" — a second request has not worked on this site), `/courts/padel-social-bethesda` (indexed, crawled 12-09; the 12-10 edit rides the sitemap), `/blog/best-padel-rackets-intermediate`, `/blog/best-padel-shoes`, `/blog/padel-gifts`, `/blog/padel-bandeja-explained` (all crawled since their PRs), the four gift-card guides (one-card edits; sitemap `lastmod` carries them; the NOX guide was crawled 12-12 regardless), `/spotlight/*` (noindex). No new `src/app/**/page.tsx` since 11-30; the only new URLs this week are the eight data-driven club pages above.

**Sitemap:** eight new club URLs today plus refreshed dates on `/blog` and the two shape guides. Resubmit `https://www.padelcourtsfinder.com/sitemap.xml` once.

---

## 5. Blockers and data caveats

- **The December 2026 core update was still rolling for the whole measured week** (day 11–17; no end logged on the status dashboard at run time), **and the December 2026 spam update rolled 12-08 → 12-09 inside it.** Every position and CTR comparison carries both. The 28-day deltas are the November update's full effect against a clean pre-update window.
- **GSC data through 12-11 in the 7-day read;** 12-12 (60 clicks) excluded as partial. Last week's 7-day baseline re-pulled at 406 page-level clicks (was 404): the ~0.5% late backfill the loop expects.
- **The 12-07 indexing wave was not actioned.** PR #30's control refresh has no post-crawl data; its judgement moves to two weeks after the crawl. PR #29 has nine days of post-crawl data, inside the rollout.
- **Only one of the four gift-card pages has been crawled since PR #30** (NOX, 12-12). The gift movement in §3 is mostly not the links.
- **PR #32 deploy:** the old pages were still serving at 09:15 ET (Vercel built the 12-14 club batch and the merge in sequence); **both refreshed guides confirmed live at 09:40 ET** ("Updated December 14, 2026" on each, `/courts/padelco-wellington` 200). Wave 1 can be requested in full today.
- **The 12-14 club batch landed on `main` during this run** (club-finder loop, `d1558b0` / `028ab79`, 08:58 ET). This run's branch was cut from `f0ea5c4` before it; the merge commit `622739a` includes both. No file overlap.
- **`padel christmas gifts` has zero impressions on 56 days**: the site is not in that result set at all.
- **No backlink visibility; Ahrefs retired** (standing): volume, SERP features and competitor columns in `rankings.csv` are blank. No competitive read of who took the positions the pre-August guides lost, or of who holds `best padel rackets` above the advanced guide.
- **Prices and scores on the refreshed pages are the ones in each racket's review** (Adipower: the budget guide), per the convention PR #29 set; no store page was re-read for this PR.
- **Request Indexing remains a Dito click**; the URL Inspection API reads status only.
- **Worktree build note** (standing): APFS-clone `node_modules` (`cp -cR`) into the worktree; symlinks break Turbopack. Build 917 pages, `links:audit` 1,991 paid links (Padel USA 127, Amazon 1,853, HEAD 10, US Padel Market 1), 0 unpaid, 0 missing `rel="sponsored"`.
- **Local `main` was three commits behind `origin/main` at run start** (Dito's 12-10 Bethesda edit); pulled `--ff-only` before branching, and again after the merge to pick up the club batch.
- The task file still says "drive GSC through Chrome"; the run used the service-account API. The 09-14 skill-file edits remain uncommitted — seventeenth run.

---

## 6. Next run checklist (2026-12-21)

1. **Status dashboard first:** has the December 2026 core update ended? If yes, the 12-21 week is the first clean post-rollout week for everything shipped since 11-30.
2. **Site clicks:** 396 (series 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → 404 → 396), position 13.30. US 210. Cohorts: racket 111 @ 13.6, state 87 @ 9.4, courts 75 @ 15.8, city 56 @ 11.9, blog-other 20 @ 17.9, near 16, home 14, review 14 @ 15.4.
3. **Indexing first:** inspect control / round / teardrop — crawled? The control judgement is two weeks after its crawl; round and teardrop likewise. If any of the three is still uncrawled on 12-21, **ship nothing from the refresh order** (14-day rule, §4) and re-queue it.
4. **SEO-DECAY-010 #3 baselines:** teardrop 2 / 119 @ 31.4 (28d 13 / 460 @ 28.3), `best teardrop padel racket` 0 / 16 @ 9.4, `teardrop padel racket` 0 / 26 @ 59.8; round 3 / 139 @ 13.7 (28d 6 / 421 @ 15.4), `round padel rackets` 0 / 38 @ 26.2, `best round padel racket` 1 / 17 @ 9.1.
5. **SEO-DECAY-010 #2 (control):** page 4 / 134 @ 7.6, 28d 21 / 658 @ 8.2; `best padel racket for control` 0 / 8 @ 6.0; `best control padel racket` 1 / 4 @ 7.0. Judge two weeks after the crawl, not 12-21 unless it was crawled by 12-07 (it was not).
6. **SEO-DECAY-010 #1 (intermediate):** page 5 / 395 @ 22.1; head terms 33.8 / 31.6 / 45.6; question query 0 / 39 @ 6.3. Record only; full re-read **12-28**.
7. **SEO-DECAY-010 #4 (shoes):** ship the refresh if rule 3 allows. Baselines: page 3 / 774 @ 18.9, 28d 6 / 2,338 @ 21.5; `best padel shoes` 1 / 83 @ 42.2; `best padel shoes 2026` 1 / 55 @ 38.7; question-form 369 impressions / 0 clicks.
8. **SEO-CTR-009 (bandeja title):** ship if `bandeja padel` ≤ 8 and the page ≤ 2 clicks in 12-12 → 12-18. Baselines: page 0 / 499 @ 6.3; `bandeja` 0 / 163 @ 4.1; `bandeja padel` 0 / 73 @ 6.4; 28d page 7 / 2,532 @ 6.7.
9. **SEO-CANNIBAL-002:** record only. Page 4 / 196 @ 35.0; gift queries 2 / 220 @ 36.6; `padel gifts` 1 / 31 @ 36.7; `padel gifts for him` 0 / 14 @ 29.5. January 11 is the next decision.
10. **SEO-CANNIBAL-003:** did Dito pick (a)/(b)/(c)? Guides 9 clicks/week, 28d 19.
11. **Watch:** spin 6 / 588 @ 5.8 (diagnose if < 10 clicks on < 650 impressions); advanced 33 / 1,179 @ 8.2 and `best padel rackets` 6 / 202 @ 7.9 (does it hold?); women 11 / 329 @ 13.5; `/california/los-angeles` 19 / 1,282 @ 10.4; `/new-york` 44 / 1,354 @ 7.2; `/texas/houston` 0 / 446 @ 12.6; M Padel Cincinnati 1 / 38 @ 14.4; NOX 18K review 0 / 117 @ 41.1; `/state-of-us-padel-2026` 1 / 229 @ 6.5; glossary 0 / 527 @ 8.0.
12. **Indexing:** the eight wave-1 URLs (requested?); the eight 12-14 clubs (indexed unaided?); PR #31 merged?
13. **Do not touch:** every other `/blog/*` page created before 2026-08-28 (one refresh per run, in §4 order, under the 14-day rule), the club templates, `/padel-near/*`, court-cost, club titles, the `padel court` theory, `/blog/padel-gifts` content until 01-11, the city intro sentence (closed), the advanced and women's guides (just gained), `/blog/padel-court-dimensions` title, anything in response to the December reshuffle.
