# SEO Improver — weekly report, 2026-12-21

**PR this run:** [#33 — SEO-CTR-009: bandeja title and meta aimed at the click](https://github.com/justfiguringitout-ship-it/padel-courts-finder/pull/33), merged `278af0e` (merge commit; content `db1b6dc`). Build 920 pages, `links:audit` 2,030 paid links, 0 unpaid. **Not shipped:** SEO-DECAY-010 #4 (the shoes refresh) — blocked by the 14-day rule set on 12-14 (§4).

**Property:** `sc-domain:padelcourtsfinder.com`
**Measured window:** 2026-11-21 → 2026-12-18 (28 days) vs 2026-10-24 → 2026-11-20
**Clean 7-day read:** 2026-12-12 → 2026-12-18 vs 2026-12-05 → 2026-12-11 (non-overlapping, both Saturday → Friday)
**Prior run:** 2026-12-14
**Data source:** Google Search Console HTTP API via `~/.claude/scripts/gsc_query.py`. Pulled 12-21 ~08:30 ET; data ran through 12-19 (46 clicks, Saturday, treated as partial and excluded from every comparison). Every pull used a limit above the row count returned (620 / 612 pages, 2,605 / 2,820 queries, 4,280 / 4,833 query×page rows for the 7-day reads; 704 / 737 pages, 5,462 / 5,157 queries and 10,523 / 10,327 query×page rows for the 28-day compare; a 16-day date×page pull of 12-05 → 12-20, 6,773 rows, for the daily cohort series). www and non-www rows merged per path. URL Inspection API for 25 URLs. One read of status.search.google.com. No browser use.

---

## 1. Executive summary

**Clicks 495 (+99, +25%)** on 28,196 impressions (−12%), CTR 1.76% (from 1.23%), **position 11.08 (from 13.30)** — the best week since the November update landed and the first above 457 since 11-14. The twelve-week series is 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → 404 → 396 → **495**. The 28-day view: **1,752 clicks (−387, −18%)** on 121,076 impressions (−11%), position 12.51 (from 9.50); the prior window now contains the first ten days of the November update, so the 28-day gap is narrowing for arithmetic reasons as much as real ones. Mobile 332 (253), desktop 161 (138); US 212 (210), UK 34 (32), Indonesia 26 (13) — **almost all of the +99 came from outside the US**, on racket-guide pages.

**The week was the racket cohort's: 211 clicks (+100) at 10.6 (from 13.6), 3.3% CTR.** Five pages gained double digits — lightweight 20 → **41** at 5.1, spin 6 → **23** (the 12-14 watch item, fully recovered on a held position), tennis elbow 11 → **27**, advanced 33 → **43**, intermediate 5 → **14** — and every pre-August page that had been demoted since November moved 10–20 places better in one week (beginners 40 → 26 with its first clicks in a month, the 2026 guide 44 → 24, the NOX 18K review 41 → 26, control 7.6 → 8.9 on 27% more impressions). None of those pages was edited; that is the **December core update ending (12-18 10:10 UTC)** and the unwinding of its reshuffle. **But the status dashboard also logs a "January 2027 core update" that began 12-16 18:00 UTC with no end**, so the two rollouts overlap and nothing shipped since 11-30 gets the clean post-rollout week I planned for. The daily series shows the turn: racket clicks 31 → 49 → 40 → 38 → 26 → 19 → **8** → 14 across 12-12 → 12-19, racket impressions 1,266 → 503, site position 10.5 on 12-15/16 back to 13.0 by 12-19. The week's total is front-loaded; the second half of it looks like the first half of the prior week.

**The reads that were due (§3):** the intermediate refresh (PR #29) is **responding** — head terms 32–46 → **14–17**, the page 22 → 11.6, clicks 5 → 14, nineteen days post-crawl; the full read on 12-28 stands. The control refresh (PR #30, live 12-07) is **still uncrawled at 14 days** (last crawl 11-29), which trips the rule I set on 12-14: **no refresh ships until it is crawled**, so the shoes refresh is not in this PR. Of the round/teardrop pair (PR #32), round was crawled 12-16 and teardrop has not been fetched since 12-12 — two days *before* its refresh. The bandeja title (SEO-CTR-009) hit its pre-committed trigger (`bandeja padel` 7.6 ≤ 8, page 0 clicks ≤ 2) and **shipped**, with one caveat recorded in §4: the page's impressions fell 63% in the same week. The gift guide fell back 5–20 places on every gift query after one week of gains; December is over for it.

**The single most important action (Dito, 7 clicks):** the indexing queue in §4b, with the control guide at the top for the third week. Fourteen days without a crawl is now the thing stopping the refresh order — not the content, not the data. Second: the "January 2027 core update" means every judgement in §3 carries a rollout caveat until it ends; I will not call anything settled until the dashboard logs an end date.

---

## 2. Movement since last run

| Cohort | 7d clicks | Δ vs prior 7d | 7d impr (prior) | 7d CTR (prior) | 7d pos (prior) | pages w/ click (prior) | 28d clicks | Δ vs prior 28d | 28d pos (prior) |
|---|---:|---:|---|---|---|---|---:|---:|---|
| racket guides (broad + modifier) | **211** | **+100** | 6,324 (5,758) | **3.34% (1.93%)** | **10.6 (13.6)** | 15 (14) | 521 | +20 | 13.5 (11.4) |
| state | 110 | +23 | 3,249 (3,556) | 3.39% (2.45%) | 7.9 (9.4) | 23 (20) | 393 | −35 | 8.7 (7.7) |
| city | 58 | +2 | 4,957 (5,979) | 1.17% (0.94%) | 10.9 (11.9) | 18 (21) | 260 | −49 | 10.9 (10.4) |
| `/courts/*` | 55 | **−20** | 7,956 (10,398) | 0.69% (0.72%) | 12.8 (15.8) | 41 (47) | 295 | **−107** | 13.7 (10.1) |
| `*-review` | 18 | +4 | 1,012 (1,059) | 1.78% (1.32%) | 11.4 (15.4) | 7 (9) | 64 | −49 | 13.3 (9.2) |
| homepage | 13 | −1 | 749 (821) | 1.74% (1.71%) | 11.3 (10.7) | 1 | 53 | −14 | 10.4 (7.8) |
| `/padel-near/*` | 13 | −3 | 369 (394) | 3.52% (4.06%) | 10.7 (8.2) | 7 (10) | 77 | +12 | 8.5 (7.2) |
| `/blog/*` other (how-to, city guides) | 10 | **−10** | 3,372 (3,695) | 0.30% (0.54%) | 15.3 (17.9) | 4 (10) | 63 | **−167** | 17.5 (11.8) |
| other (`/search`, `/get-started/*`, `/state-of-us-padel-2026`) | 7 | +3 | 1,359 (1,947) | 0.52% (0.21%) | 17.6 (19.9) | 4 (3) | 31 | +3 | 18.5 (13.8) |

Same cohort classifier as 11-30 → 12-14. Prior-week numbers re-pulled within a click of last week's report (page-level 397 vs 396): the late backfill was negligible this time. The racket cohort's 28-day total is now **above** its pre-update window (521 vs 501) — the September pages and the advanced guide have replaced what the pre-August pages lost. The club cohort and the pre-August how-to pages carry the whole remaining 28-day gap.

### Daily clicks by cohort

| Date | racket | courts | state | blog-other | city | review | home | near | site pos | racket impr | courts impr | blog-other impr |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 12-12 Sat | 31 | 1 | 12 | 2 | 7 | 3 | 2 | 2 | 13.7 | 1,032 | 1,242 | 572 |
| 12-13 Sun | **49** | 7 | 19 | 1 | 7 | 4 | 3 | 1 | 12.1 | **1,266** | 1,188 | 534 |
| 12-14 Mon | 40 | 12 | 8 | 0 | 11 | 1 | 1 | 2 | 11.7 | 1,075 | 1,430 | 486 |
| 12-15 Tue | 38 | 11 | 24 | 3 | 8 | 1 | 3 | 2 | **10.5** | 965 | 1,307 | 472 |
| 12-16 Wed | 26 | 6 | 13 | 2 | 7 | 4 | 2 | 3 | 10.5 | 780 | 1,058 | 472 |
| 12-17 Thu | 19 | 7 | 14 | 1 | 13 | 0 | 2 | 1 | 11.4 | 703 | 906 | 413 |
| 12-18 Fri | **8** | 11 | 20 | 1 | 5 | 5 | 0 | 2 | 12.8 | **503** | 825 | 423 |
| 12-19 Sat (partial) | 14 | 10 | 10 | 2 | 6 | 0 | 1 | 2 | 13.0 | 601 | 828 | 453 |

The racket cohort peaked on Sunday 12-13 and halved by Thursday; racket impressions fell every day from 12-13. The turn (12-16) is the day the dashboard logs the "January 2027 core update" starting, and the slide runs through the December update's logged end (12-18). The club cohort's impressions fell 35% across the same days (1,430 → 825), with no position loss to match (12.8, from 15.8) — fewer club-name searches in the week before Christmas is the plainest reading. Nothing site-side moved on these days: PR #32 went live 12-14 09:40 ET, before the peak, and touched two pages that together had 4 clicks.

### Blog pages, 7d this week vs prior (impression ratio ≥ 0.8 = held)

| Page | 7d clicks (prior) | Impr ratio | Pos (prior) | 28d clicks (prior) |
|---|---|---:|---|---|
| `/blog/best-padel-rackets-advanced` | **43 (33)** | 1.13 | 7.5 (8.2) | **87 (18)** |
| `/blog/best-lightweight-padel-rackets` | **41 (20)** | 1.14 | **5.1 (7.2)** | 95 (67) |
| `/blog/best-padel-rackets-tennis-elbow` | **27 (11)** | 1.04 | 5.1 (6.2) | 71 (74) |
| `/blog/best-padel-rackets-spin` | **23 (6)** | 0.84 | 5.1 (5.8) | 75 (51) |
| `/blog/best-padel-rackets-women` | 17 (11) | 1.34 | **8.4 (13.5)** | 33 (7) |
| `/blog/best-padel-rackets-intermediate` | **14 (5)** | **1.65** | **11.6 (22.1)** | 26 (53) |
| `/blog/best-budget-padel-rackets` | 11 (3) | 1.19 | 10.6 (12.9) | 22 (21) |
| `/blog/best-padel-rackets-control` | 9 (4) | 1.27 | 8.9 (7.6) | 21 (83) |
| `/blog/best-nox-padel-rackets` | 7 (5) | 0.92 | 6.9 (9.2) | 34 (38) |
| `/blog/best-padel-shoes` | 6 (3) | 1.37 | **12.9 (18.9)** | 12 (29) |
| `/blog/best-padel-rackets-beginners` | **6 (0)** | 0.95 | **26.4 (40.3)** | 8 (10) |
| `/blog/wilson-optix-v1-review` | 5 (3) | 1.20 | 5.4 (5.4) | 14 (13) |
| `/blog/best-padel-rackets-tennis-players` | 5 (4) | 0.89 | 6.9 (7.7) | 11 (7) |
| `/blog/best-wilson-padel-rackets` | 3 (3) | **0.77** | 8.9 (9.1) | 11 (13) |
| `/blog/best-teardrop-padel-rackets` | 3 (2) | 1.06 | 22.2 (31.4) | 14 (34) |
| `/blog/nox-at10-genius-18k-review` | **3 (0)** | 1.08 | **26.3 (41.1)** | 4 (26) |
| `/blog/wilson-bela-v3-review` | 3 (1) | 1.04 | 6.4 (11.9) | 10 (19) |
| `/blog/nox-at10-genius-attack-review` | 3 (1) | 1.27 | 8.3 (11.6) | 5 (4) |
| `/blog/padel-positioning-guide` | 2 (2) | 1.02 | 7.4 (8.7) | 6 (30) |
| `/blog/babolat-contact-review` | 2 (3) | **0.64** | 9.1 (10.2) | 8 (7) |
| `/blog/best-round-padel-rackets` | 1 (3) | 1.15 | 14.1 (13.7) | 6 (7) |
| `/blog/padel-court-cost` | 1 (0) | 1.00 | 27.8 (27.9) | 1 (2) |
| `/blog/best-padel-rackets-power` | 1 (0) | 1.40 | 41.2 (30.7) | 3 (8) |
| `/blog/best-padel-clubs-west-palm-beach` | 0 (1) | **2.51** | 7.4 (7.8) | 1 (1) |
| `/blog/padel-court-dimensions` | 0 (1) | **0.55** | **14.2 (10.1)** | 5 (7) |
| `/blog/padel-bandeja-explained` | **0 (0)** | **0.37** | 7.7 (6.3) | 4 (8) |
| `/blog/bullpadel-neuron-review` | 0 (2) | 0.93 | 13.0 (15.4) | 7 (0) |
| `/blog/padel-scoring-explained` | 0 (1) | **0.77** | 9.6 (9.8) | 3 (2) |
| `/blog/best-padel-rackets-2026` | 0 (1) | 1.04 | **24.2 (44.0)** | 4 (10) |
| `/blog/padel-gifts` | **0 (4)** | **0.62** | 37.1 (35.0) | 6 (0) |
| `/blog/padel-vs-pickleball` | 0 (0) | 1.21 | 11.4 (18.0) | 0 (0) |
| `/blog/best-padel-bags` | 0 (0) | **0.61** | 24.4 (28.1) | 8 (9) |

The held-vs-collapsed split loosened for the first time: every pre-August racket page moved 10–20 places better (beginners, 2026 guide, 18K review, teardrop, power excepted at 41) and the control page gained impressions without a crawl. None of it is an edit. The two how-to pages that were the site's steadiest page-one holders both lost impressions — bandeja −63%, dimensions −45% — on held or slightly worse positions; the bandeja `what is a bandeja beater?` query that carried 199 impressions a month ago has 28 in this 28 days and none this week. That reads as a SERP-feature change on the definitional queries, not a demotion, and I cannot see it from here.

### Biggest 7-day page movements

| Page | Clicks | Δ | Impr | Pos (prior) | Note |
|---|---:|---:|---:|---|---|
| `/blog/best-lightweight-padel-rackets` | 41 | **+21** | 708 | **5.1 (7.2)** | `lightweight padel racket` 4 / 65 @ 6.7 (1 / 36 @ 10.9); `lightest padel racket` 2 / 28 @ 3.6; eleven distinct queries with a click |
| `/blog/best-padel-rackets-spin` | 23 | **+17** | 495 | 5.1 (5.8) | the 12-14 watch item: clicks back on 16% fewer impressions, CTR 1.0% → 4.6%; `best padel racket for spin` 1 / 13 @ 3.9 |
| `/blog/best-padel-rackets-tennis-elbow` | 27 | +16 | 326 | **5.1 (6.2)** | `best padel racket for tennis elbow` 4 / 25 @ 3.5 (2 / 37 @ 5.8), CTR 3.5% → 8.3% |
| `/blog/best-padel-rackets-advanced` | 43 | +10 | 1,333 | 7.5 (8.2) | `best padel rackets` 5 / 170 @ **7.7** (6 / 202 @ 7.9) — held; `best padel rackets for advanced players` 5 / 94 @ **4.8** (1 / 96 @ 7.6) |
| `/blog/best-padel-rackets-intermediate` | 14 | +9 | 653 | **11.6 (22.1)** | §3 |
| `/blog/best-budget-padel-rackets` | 11 | +8 | 426 | 10.6 (12.9) | `best budget padel racket` 1 / 18 @ 5.7 (0 / 4 @ 13.5) |
| `/blog/best-padel-rackets-women` | 17 | +6 | 440 | **8.4 (13.5)** | `best padel rackets for women` 0 / 25 @ 10.0 (22.0); clicks are long-tail again |
| `/blog/best-padel-rackets-beginners` | 6 | +6 | 364 | **26.4 (40.3)** | `best padel racket for beginners` 1 / 48 @ 33.4 (0 / 73 @ 49.4) — first click on the head term since October |
| `/washington` | 7 | +6 | 36 | 7.8 (9.6) | |
| `/blog/best-padel-rackets-control` | 9 | +5 | 170 | 8.9 (7.6) | old page (not crawled since 11-29); `best control racket padel` 2 / 6 |
| `/maryland` | 6 | +5 | 89 | 8.7 (11.2) | |
| `/courts/cascadia-padel` | 1 | **−9** | 29 | 3.9 (5.2) | `cascadia padel` 1 / 5 @ 2.2 (4 / 9), `padel kirkland` 0 / 2 (1 / 4): the brand queries' impressions halved, position held |
| `/courts/patl-kirkland` | 4 | −5 | 36 | 5.1 (5.5) | same pattern |
| `/blog/best-padel-clubs-tucson` | 0 | −4 | 19 | 12.3 (32.5) | last week's 4 clicks did not repeat |
| `/blog/padel-gifts` | 0 | −4 | 121 | 37.1 (35.0) | §3 |
| `/california/los-angeles` | 16 | −3 | 1,014 | 10.1 (10.4) | impressions −21%; `padel los angeles` 3 / 79 @ 6.8 |
| `/illinois/chicago` | 0 | −3 | 326 | **16.2 (11.9)** | `padel chicago` 0 / 48 @ 10.3 (0 / 25 @ 10.0) |
| `/new-york` | 41 | −3 | 1,258 | 6.7 (7.2) | `padel nyc` 5 / 127 @ 4.3 (7 / 161 @ 3.6); `padel new york` 0 / 66 @ 4.6 |
| `/texas` | 0 | −3 | 63 | 19.9 (16.4) | |

### Tracked keywords (`rankings.csv`, 104 rows, 28d position vs prior 28d)

26 gained · 15 flat · 61 lost · 0 new · 2 dropped (`padel courts brooklyn`, `sh19` — no rows in either window on the current pull). Seeds: `padel courts near me` 10.0 (6.2), 58 clicks (55), the homepage's share 3 / 322 @ 7.1 and the 7-day read **19 / 255 @ 7.3** (15 / 269 @ 5.9); `padel near me` 7.7 (6.0), 32 (51), 7-day **12 / 358 @ 7.2** (2 / 327 @ 7.1) — the best week for the term since the update; `padel court near me` 8.7 (7.5), 19 (8); `best padel racket` 28.3 (38.9) on 317 impressions (89), the advanced guide taking 207 of them at 22.4; `best padel rackets` **13.5 (35.8), 11 clicks (0)** on 465 impressions — the advanced guide owns it; `best padel racket for beginners` 53.3 (26.9); `padel court cost` 32.5 (15.9); `padel vs pickleball` 18.0 (29.9); `indoor padel courts` 23.8 (14.5); `what is padel` and `padel racket review` have no rows. `padel` itself 846 impressions (780) at 8.4 — the broad head term's impressions are back above the prior window for the first time since the update. Losses are the same list as last week, all pre-August content or directory head terms, and the 28-day windows are both post-update now so the deltas are small: `nox at10 genius 18k` 61.3 (28.2), `best padel racket for beginners` 53.3 (26.9), `i95 padel` 34.8 (6.9), `best beginner padel racket` 53.7 (30.9), `padel gifts for her` 40.4 (17.9), `best intermediate padel racket` 37.1 (15.2), `padel haus` 30.3 (9.6), `padel boston` 29.7 (10.7).

---

## 3. Did last week's changes work

| ID | Status | Verdict |
|---|---|---|
| **SEO-DECAY-010 #1** (intermediate refresh, PR #29, `c4de8b0`, crawled 12-02) | **Responding — second straight week better, 19 days post-crawl** | Page 7d **14 / 653 @ 11.6** (5 / 395 @ 22.1): impressions +65%, ten places, nine more clicks. 28d 26 / 1,522 @ 19.8 against 95 / 3,464 @ 9.0 pre-update. Head terms, 7d: `best padel racket for intermediate` 2 / 79 @ **16.7** (33.8); `best padel rackets for intermediate players` 1 / 56 @ **17.0** (31.6); `best intermediate padel racket` 1 / 35 @ **14.8** (45.6); `intermediate padel rackets` 0 / 19 @ 47.2 (66.9); `best padel racket for intermediate players` 0 / 13 @ 17.1; the question query `what is the best padel racket for intermediate players?` 0 / **104** @ 5.7 (0 / 39 @ 6.3). Every head term is 15–30 places better than two weeks ago and roughly where it was before the update minus six places. The caveat is the one that applies to the whole site: the pre-August pages that were *not* refreshed (beginners, 2026 guide, 18K review) also moved 14–20 places this week, so part of this is the update ending. The refreshed page moved further (ten places vs the unrefreshed pages' 14–20 from a worse base, and it is the only one of them on page two with clicks). **Full read 12-28 as planned**; no edit |
| **SEO-DECAY-010 #2** (control refresh, PR #30, `1ba5ac6`, live 12-07) | **Still not crawled — 14 days. The 14-day rule fires (§4)** | Last crawl 2026-11-29, unchanged for the third report. Page 7d 9 / 170 @ 8.9 (4 / 134 @ 7.6); 28d 21 / 623 @ 8.9 (83 / 2,093 @ 7.1). `best control racket padel` 2 / 6 @ 7.7; `best control padel rackets` 0 / 8 @ 10.1 (new this week); `best padel racket for control` 0 / 3 @ 16.3 (0 / 8 @ 6.0); `best control padel racket` 0 / 5 @ 6.0 (1 / 4 @ 7.0); the new FAQ question still has no impressions. All of this is the old page. The 12-14 wave listed this URL first; the inspection shows no fetch. **Stays at the top of today's queue** |
| **SEO-DECAY-010 #3** (round + teardrop, PR #32, live 12-14 09:40 ET) | **Round crawled 12-16; teardrop NOT crawled since 12-12 (two days before the refresh)** | Round 7d 1 / 160 @ 14.1 (3 / 139 @ 13.7); 28d 6 / 533 @ 15.1 (7 / 290 @ 13.2). `round padel rackets` 0 / 36 @ **33.6** (26.2) — worse; `best round padel racket` 0 / 9 @ 9.1 (1 / 17 @ 9.1); `best all round padel racket` 0 / 6 @ 21.5 (new); the question query `what are the best round padel rackets to buy for control and a forgiving sweet spot?` 0 / 4 @ 9.0. Two days of post-crawl data; judge **12-30 or later** (the 01-04 run). Teardrop 7d 3 / 126 @ 22.2 (2 / 119 @ 31.4); 28d 14 / 480 @ 27.6 (34 / 895 @ 11.2). `best teardrop padel racket` 1 / 14 @ **5.9** (0 / 16 @ 9.4); `teardrop padel racket` 0 / 23 @ 49.2 (59.8); `teardrop head shape padel rackets` 0 / 14 @ 54.2 (63.6). Nine places on the old page, the same reshuffle as every other pre-August page. Teardrop goes in today's queue; judged two weeks after whatever day it is crawled |
| **SEO-CTR-008** (shoes Q&A block, closed 12-14; page = refresh order #4) | **Refresh NOT shipped (14-day rule). Page read: better on the reshuffle** | Page 7d 6 / 1,061 @ **12.9** (3 / 774 @ 18.9): impressions +37%, six places. 28d 12 / 2,925 @ 18.1 (29 / 3,598 @ 13.5). `best padel shoes` 1 / 130 @ **23.2** (1 / 83 @ 42.2); `best padel shoes 2026` 0 / 57 @ 23.8 (1 / 55 @ 38.7); `best padel shoes for men` 0 / 21 @ 35.0 (61.9). Question-form: `what are the best padel shoes for intermediate players?` 0 / **142** @ 6.5 (0 / 70 @ 4.9), `who makes lightweight shoes for competitive padel?` 0 / 127 @ 4.6 (120), `who makes the most durable padel shoes?` 0 / 107 @ 4.6 (71), `what are the most comfortable padel shoes under $150?` 0 / 90 @ 4.0 (74), `where to find padel shoes with reinforced toes?` 0 / 21 @ 6.4 (34): **487 question-form impressions at 4–6.5, up 32%, zero clicks** — the ninth week of the pattern. Crawled 12-15 (unprompted). The refresh is written up and ready (three picks, compare table, buyable-today rule, Q&A block kept) and ships the first run after the control page is crawled |
| **SEO-CANNIBAL-002** (gifts: rebuild + internal links, PR #30) | **Fourth read: gave back last week's gains. December is over** | Page 7d **0 / 121 @ 37.1** (4 / 196 @ 35.0); 28d 6 / 724 @ 36.9. Gift queries: `padel gifts` 0 / 15 @ 44.8 (1 / 31 @ 36.7); `padel gifts for him` 0 / 7 @ 41.7 (0 / 20 @ 21.0); `padel gifts for men` 0 / 5 @ 52.0 (1 / 19 @ 32.8); `padel gifts for her` 0 / 29 @ 43.0 (0 / 43 @ 35.6, all on the Mother's Day page); `gifts for padel players` 0 / 6 @ 51.8 (39.4); `padel gift ideas` 0 / 11 @ 41.5 (39.2); `padel christmas gifts` zero impressions on 56 days; `cadeau padel` and `padel geschenk` (French and German) 9 impressions each. Five to twenty places worse on every gift query in one week, impressions −38%. The page was crawled 12-20 — all four gift-card guides have now been crawled since PR #30 (lightweight 12-15, spin 12-18, tennis elbow 12-16, NOX 12-12 — inferred from their own crawl dates on this and the prior inspection). The links are in the index and the page is on page four or five. **January 11 decision stands** (retitle toward `for him` / `for men` / `for her`, drop the Christmas framing) |
| **SEO-STRIKE-006 → SEO-CTR-009** (bandeja heading → title) | **Title SHIPPED this run (PR #33). Heading read closed** | Page 7d **0 / 184 @ 7.7** (0 / 499 @ 6.3): impressions **−63%**. `bandeja` 0 / **33** @ 6.5 (0 / 163 @ 4.1); `bandeja padel` 0 / 37 @ 7.6 (0 / 73 @ 6.4); `padel bandeja` 0 / 7 @ 9.1 (20); `what is bandeja` no rows (6); `what is a bandeja beater?` no rows this week, 28 impressions / 28d (199 in the window before). 28d page 4 / 1,753 @ 7.0 (8 / 2,589 @ 7.0); `bandeja` 452 @ 6.8 (598 @ 8.7); `bandeja padel` 2 / 255 @ 6.8 (2 / 321 @ 7.3). The trigger ("ship if `bandeja padel` ≤ 8 and ≤ 2 page clicks") is met and the skip condition ("off page one") is not: the page is at 7.7 on the impressions it still gets. Shipped. But the honest reading of −63% impressions on a held position is that Google is showing the page for far fewer `bandeja` searches — a SERP change on the definitional queries (an AI overview or a dictionary block absorbing them), not a position loss — and a title cannot fix that. The title test now runs on ~200 impressions a week instead of ~500; the read on 01-04 needs to separate "CTR moved" from "impressions kept falling". Baselines in §4 |
| **SEO-CANNIBAL-003** (22 city-guide posts vs city pages) | **Awaiting Dito's pick** | Guides **1 click** this week (9), 28d **17 (135)**. The West Palm Beach guide is the new oddity: 0 / **414** @ 7.4 (1 / 165 @ 7.8), 28d 1 / 598, all of it a cluster of long AI-style question queries that did not exist a month ago (`which clubs in west palm beach rent singles padel courts by the hour if there are only two of us?` 8 impressions, `are there any indoor padel clubs in west palm beach where i can book a court and use a sauna and cold plunge after my match?` 7, forty-odd more) — fan-out queries from an AI assistant, zero clicks, same as the shoes page's. `padel chicago` 28d 0 / 129 @ 9.6 (9 / 267 @ 6.3), now 48 impressions to `/illinois/chicago` at 10.3 and 2 to the guide. Option (a) from 11-23 stands. Nothing built until he picks |
| **SEO-INDEX** (the 12-14 wave; club rule) | **Wave 1 partly reflected; the control URL at the top of it was not fetched** | Wave 1 (8 URLs): control **not crawled** (11-29); round crawled 12-16; teardrop not since 12-12; TEMPO Heights "unknown" (unchanged); Smash Labs "Discovered" (unchanged); Social District Houston "unknown" (unchanged); **Knickerbocker indexed** (crawled 12-15, was "unknown"); **`/rhode-island/westerly` indexed** (crawled 12-16, was "unknown"). Two of five stragglers indexed and the round guide fetched two days after its PR are consistent with requests; the control URL untouched and three stragglers unchanged are not. I cannot tell from the API whether the wave was clicked in part or whether Google found the two on its own. Wave 2 (the 12-14 club batch): **7 of 8 indexed** unaided (crawled 12-14 → 12-16); Padel MKE Menomonee Valley "Discovered". Diablo and Phantom "unknown", Vitesse "Discovered", at 51–52 days — the second-request rule holds (do not request again). **12-21 club batch** (`4e8f94a` + `36f1935`, pushed 07:11 ET today from the club-finder loop, before this run): seven new clubs, four moved to open, M Padel Minneapolis removed (308 → `/minnesota`, verified; the page had 3 clicks / 57 impressions this week — the club is gone from Mouratoglou's site, so the removal is right), eleven data updates, and the "320+ clubs across 39 states" line on ten blog pages became "400+ clubs across 41 states". All seven new URLs 200 on www at 08:45 ET. Too fresh to inspect; the 12-14 batch indexed itself within two days, so they are wave 2 only if still missing tomorrow |
| **SEO-CONTENT-010 / -009 / -008** (lightweight, NOX, budget) | **Lightweight's best week ever** | 41 / 708 @ **5.1** (20 / 622 @ 7.2); 7 / 394 @ 6.9 (5 / 429 @ 9.2); 11 / 426 @ 10.6 (3 / 357 @ 12.9). 28d 95 / 34 / 22. Spin (closed) **23 / 495 @ 5.1** (6 / 588 @ 5.8) — the 12-14 watch item is closed: one bad week, not a trend. Tennis elbow 27 / 326 @ 5.1 (11 / 314 @ 6.2), 28d 71. Wilson 3 / 257 @ 8.9 (3 / 333 @ 9.1). Advanced (September) 43 / 1,333 @ 7.5 — `best padel rackets` held at 7.7, `best padel rackets for advanced players` 7.6 → 4.8. Women 17 / 440 @ 8.4 (11 / 329 @ 13.5), 28d 33 (7) |
| **SEO-DECAY-004 / -007 / -005** (beginners, 2026 guide, NOX 18K review) | Record — all three moved 14–20 places on the reshuffle | Beginners **6 / 364 @ 26.4** (0 / 384 @ 40.3), 28d 8 (10); `best padel racket for beginners` 1 / 48 @ 33.4 (49.4); 2026 guide 0 / 150 @ **24.2** (44.0), 28d 4 (10); NOX 18K review **3 / 126 @ 26.3** (0 / 117 @ 41.1), 28d 4 (26); `nox at10 genius 18k` 0 / 30 @ 53.5 (63.5). None edited (the 18K review got the "400+ clubs" copy line today, after the window). The refresh order is unchanged: shoes, then the 18K review with the January year-swap, then beginners / 2026 guide |
| **SEO-DECAY-006** (city intro sentence, closed 11-30) | Closed; record | Cohort 58 / 4,957 @ 10.9 / **1.17%** (56 / 5,979 @ 11.9 / 0.94%): CTR up for the first time in five weeks, on 17% fewer impressions. Not reopened |
| **Dito's 10-31 content** | Dimensions lost impressions; nothing else moved | Dimensions 0 / 273 @ **14.2** (1 / 492 @ 10.1), `padel court dimensions` 0 / 26 @ 25.3 (0 / 52 @ 16.3), `padel court size in feet` 0 / 14 @ 16.5 (41 @ 10.7) — impressions −45%, four to nine places, same week as the bandeja collapse and the same kind of definitional query; 28d still 5 / 1,775 @ 10.2. Scoring 0 / 167 @ 9.6 (1 / 218 @ 9.8); glossary 1 / 378 @ 8.0 (0 / 527), 28d 9 (10); `/blog/padel-vs-pickleball` 0 / 87 @ **11.4** (0 / 72 @ 18.0), seven places better again, still no click in 56 days |
| **Club-page cohort** | Clicks −20 on impressions −23%, position six places better | 55 (75), 41 pages with a click (47), 7,956 impressions (10,398), position 12.8 (15.8), CTR 0.69%. Top pages: Open Gate 4 / 35 @ 7.4, PATL Kirkland 4 / 36 @ 5.1 (9), Elite Padel Orlando 3 / 83 @ 13.3 (0), M Padel Minneapolis 3 / 57 @ 7.8 (removed today), Cascadia 1 / 29 @ 3.9 (**10**). Club-name queries: `laredo padel club` 0 / 111 @ 8.5 (0 / 133 @ 8.9), `padel x miami` 0 / 38 @ 9.4 (63), `padeland` 0 / 28 @ 9.8 (35), `new orleans padel club` 0 / 42 @ 8.6 (36), `padel club palm beach` 0 / 20 @ 8.3 (0 / 39 @ 15.9). 28d 295 (402). Fewer brand searches across the board in the week before Christmas; positions held or improved. Not a page problem |

**Confounders this week.** The December 2026 core update rolled through the first six days of the window and ended 12-18 10:10 UTC; the status dashboard logs a **"January 2027 core update" beginning 12-16 18:00 UTC, no end** — so 12-16 → 12-18 sits inside both, and every day since is inside the new one. The spam update (12-08 → 12-09) is in the prior week only. Site-side inside the window: PR #32 (round + teardrop refresh, live 12-14 09:40 ET; round crawled 12-16, teardrop not) and the 12-14 club batch (eight URLs, seven indexed). After the window: this run's PR #33 and today's 12-21 club batch (seven new clubs, one removal with a 308, the "400+ clubs" copy line on ten blog pages — a one-line edit on each, none of them a ranking change). PR #31 (`robots.txt`, AI crawlers, Dito's, opened 12-07) is still **open and unmerged**. Christmas week has begun: 12-18 and 12-19 are the lowest-impression days in the 36-day series for the whole site (3,164 and 3,382).

---

## 4. This week's improvements

### SEO-CTR-009 — bandeja title and meta *(SHIPPED — see PR at top)*

**Evidence.** §3: 28 days on page one for `bandeja` (452 impressions @ 6.8) and `bandeja padel` (255 @ 6.8), page 4 clicks / 1,753 impressions (0.23% CTR); this week 0 / 184 @ 7.7. The heading (SEO-STRIKE-006, PR #27) gained position on two reads and never a click. Trigger met: `bandeja padel` 7.6 ≤ 8, page clicks 0 ≤ 2, page still on page one.

**Change shipped** (`db1b6dc`): title "Bandeja in Padel: What It Is and How to Hit It" → **"Bandeja in Padel: How to Hit It Step by Step (and Bandeja vs Víbora)"**; meta → **"A bandeja is padel's sliced overhead that answers a lob and keeps you at the net. Grip, contact point, where to aim, the five mistakes everyone makes, drills, and how it differs from the víbora and the smash."** H1, body and FAQ unchanged; Article `dateModified`, the visible "Updated" line, the blog index card and `page-dates.json` moved to 2026-12-21 so the sitemap carries the change. Build 920 pages; `links:audit` clean.

**Caveats recorded for the read.** (1) The new title is 69 characters before the " | Padel Courts Finder" suffix; Google will cut it after "Step by Step" on most devices, which is the part that matters, and the víbora clause survives in the meta. (2) The page lost 63% of its impressions this week on a held position (§3). If that continues, the test is running on ~200 impressions a week and 4–6 clicks is out of reach whatever the CTR; the 01-04 read must report CTR and impressions separately. (3) A title change can move position; the heading read is closed, so that is acceptable.

**Baselines** (7d / 28d): page 0 / 184 @ 7.7 and 4 / 1,753 @ 7.0; `bandeja` 0 / 33 @ 6.5 and 0 / 452 @ 6.8; `bandeja padel` 0 / 37 @ 7.6 and 2 / 255 @ 6.8; `padel bandeja` 0 / 7 @ 9.1 and 0 / 72 @ 7.9. Last crawl 12-05. **Expected effect:** CTR 0.2–0.3% → ~1% on whatever impressions remain. Judged two weeks after the crawl (the §4b request; if uncrawled by 12-28, record only).

### SEO-DECAY-010 — refresh order: #4 shoes *(NOT SHIPPED — 14-day rule)*

The rule set on 12-14: *if any refreshed page is still uncrawled 14 days after its PR, stop shipping refreshes until it is, because at that point the indexing clicks, not the content, are the constraint.* The control page (PR #30, 12-07) is at 14 days uncrawled today, and the teardrop page (PR #32, 12-14) at 7. Two of the three refreshed pages are unread. Shipping a fourth would put three refreshes in the queue behind one click that has not happened in two weeks. The shoes refresh is written (§3) and ships the first run after the control page shows a crawl date later than 12-07 — if that is 12-28, it ships 12-28.

**What the order looks like now:** #2 control — waiting on crawl; #3 round — crawled 12-16, judge 12-30+; #3 teardrop — waiting on crawl; #4 shoes — ready, gated; #5 NOX 18K review (28d 4 / 616 @ 31.7, the year-swap attached) — January; beginners / 2026 guide — January. One per run from here, under the rule.

### SEO-CANNIBAL-002 — gifts *(SIT OUT DECEMBER; January title)*

Fell back 5–20 places this week after one week of gains; zero clicks; page four to five with four days to Christmas. No edit. The 01-11 decision stands: retitle toward `padel gifts for him` / `for men` / `for her` (28d 74 / 64 / 21 impressions on the page or its Mother's Day twin), drop the Christmas framing the page has never ranked for (`padel christmas gifts`: zero impressions in 56 days), and decide whether the Mother's Day and Father's Day pages should fold into it (they take `padel gifts for her` 29 / 29 impressions this week).

### SEO-CANNIBAL-003 — city guides *(DECISION FOR DITO, P2)*

Unchanged from 11-23: option (a) — rewrite the seven guides with ≥ 8 pre-update clicks (Phoenix, Chicago, Miami, San Francisco, New Jersey, Dallas, Atlanta) as editorial rankings and 301 the fifteen sub-5-click ones to their twin or state page. Cohort 17 clicks / 28d against 135, 1 this week. New fact for the decision: the West Palm Beach guide is drawing 400+ AI fan-out impressions a week at position 7 with no clicks — the same pattern as the shoes Q&A block — which argues that the guides' residual value is visibility in AI answers, not clicks, and does not change option (a). Needs his yes on the split before anything is built.

### Not acted, on purpose

- **The racket cohort's five double-digit gainers** — lightweight, spin, tennis elbow, advanced, intermediate. Nothing is touched on a page inside a new rollout that just had its best week.
- **The pre-August pages' 14–20-place jump** (beginners, 2026 guide, 18K review, teardrop) — the reshuffle, not the site. The refresh order does not change because of it; it would be the same mistake as the intermediate page's "two fixes made it worse" in August.
- **`/blog/padel-court-dimensions` and the bandeja impressions collapse** — same week, same kind of query (definitional), both on held positions. A SERP-feature change I cannot see. Watch both; if dimensions is still under 300 impressions a week on 12-28, note it as a pattern, not a page problem.
- **`/illinois/chicago` 11.9 → 16.2, `/texas/houston` 1 / 331 @ 13.1, `/california/los-angeles` impressions −21%** — city pages inside a rollout the week before Christmas. The city intro sentence is closed (SEO-DECAY-006); nothing new.
- **`padel new york` 0 / 66 @ 4.6 on `/new-york`** — zero clicks at position 4.6 on a page that takes 41 clicks a week from `padel nyc` and the near-me terms. Local-pack queries; the organic result below the map does not get the click. Not a title problem.
- **M Padel Minneapolis removal** (club-finder, today) — the page had 3 clicks this week; the club no longer exists on Mouratoglou's site; the 308 to `/minnesota` is right. Recorded so the courts cohort's −3 next week is understood.
- **`laredo padel club`, `padel court`, court-cost, `/padel-near/*`, club titles, the four broad racket guides** — standing do-not-reopen list.
- **PR #31 (robots.txt AI crawlers)** — Dito's, open since 12-07, not this loop's to merge.
- **GEO / question-form queries** — site-wide **1,379 impressions, 0 clicks** this week (997 / 3); 28d 3,763 / 9. The shoes page's five questions (487 impressions) and the intermediate question (104) hold positions 4–7; the West Palm Beach guide added a 400-impression cluster from nothing. Visibility line only; closed as a click source.
- **tsc errors in `src/lib/court-adapter.ts`** — pre-existing on `main`, build passes, outside this loop's remit.

---

## 4b. Indexing queue

**Wave 1 — today, 7 requests.** The two unread refreshes first (the control page is at 14 days and is now the gate on the whole refresh order; teardrop has not been fetched since before its refresh), then today's title change, then the three 12-07 stragglers for the **third and last** listing (the second-request rule applies to them after this), then the one 12-14 club still "Discovered":

```
https://www.padelcourtsfinder.com/blog/best-padel-rackets-control
https://www.padelcourtsfinder.com/blog/best-teardrop-padel-rackets
https://www.padelcourtsfinder.com/blog/padel-bandeja-explained
https://www.padelcourtsfinder.com/courts/tempo-heights
https://www.padelcourtsfinder.com/courts/smash-labs-racquet-club
https://www.padelcourtsfinder.com/courts/social-district-houston
https://www.padelcourtsfinder.com/courts/padel-mke-menomonee-valley
```

The bandeja URL is live: the new title and the "Updated December 21, 2026" line were serving at 09:05 ET, so all seven can be requested today.

**Wave 2 — tomorrow, only the ones still not indexed, up to 7.** The 12-21 club batch (pushed 07:11 ET today; the 12-14 batch indexed 7 of 8 unaided within two days, so inspect first and request only the ones still "unknown" or "Discovered"):

```
https://www.padelcourtsfinder.com/courts/ultra-club-midtown
https://www.padelcourtsfinder.com/courts/the-seattle-padel-club
https://www.padelcourtsfinder.com/courts/spark-padel-club
https://www.padelcourtsfinder.com/courts/rush-racquet-social-club
https://www.padelcourtsfinder.com/courts/studio-arenna-fort-worth
https://www.padelcourtsfinder.com/courts/south-beach-racquet-club
https://www.padelcourtsfinder.com/courts/four-seasons-resort-puerto-rico
```

**Do not request:** Diablo / Phantom / Vitesse (51–52 days, "unknown" / "Discovered"; a second request has not worked on this site), `/blog/best-round-padel-rackets` (crawled 12-16), `/blog/best-padel-shoes` (12-15), `/blog/best-padel-rackets-intermediate` (12-02), `/blog/padel-gifts` (12-20), `/blog/best-padel-rackets-advanced` (12-15), Knickerbocker and `/rhode-island/westerly` (indexed 12-15/16), the seven indexed 12-14 clubs, the four "now open" clubs and eleven data-updated clubs (data edits ride the sitemap `lastmod`), the ten blog pages with the "400+ clubs" copy line (one-line edits; sitemap), `/spotlight/*` (noindex). No new `src/app/**/page.tsx` since 11-30; the only new URLs this week are the seven data-driven club pages above.

**Sitemap:** seven new club URLs, one removed, refreshed dates on `/blog/padel-bandeja-explained`, `/blog` and the updated clubs. Resubmit `https://www.padelcourtsfinder.com/sitemap.xml` once.

---

## 5. Blockers and data caveats

- **Two core updates overlap in the window.** December 2026 core update: 11-24 15:02 → **12-18 10:10 UTC** (ended). "January 2027 core update" (the dashboard's name): **began 12-16 18:00 UTC, no end logged** at run time. Every position and CTR comparison in this report carries one or both; the 12-28 read is also inside the new one unless it ends this week.
- **GSC data through 12-18 in the 7-day read;** 12-19 (46 clicks) excluded as partial. Last week's 7-day baseline re-pulled at 397 page-level clicks (was 396): no material backfill.
- **The control page is uncrawled 14 days after PR #30.** The refresh order is halted by rule until it is crawled; the shoes refresh is ready and waiting. The teardrop page is uncrawled 7 days after PR #32. Whether the 12-14 wave was clicked is **not determinable from the API**: two of its eight URLs show new crawls consistent with a request, the top one shows none.
- **The bandeja page lost 63% of its impressions in the week the title test starts** (§3, §4). The test's power is correspondingly lower; the read must separate CTR from impressions.
- **PR #33 deploy:** merged `278af0e` at ~08:55 ET; **confirmed live at 09:05 ET** (new `<title>` and "Updated December 21, 2026" on the page).
- **The 12-21 club batch landed on `main` 80 minutes before this run** (club-finder loop, `4e8f94a` / `36f1935`, 07:11 ET). This run's branch was cut from it; no file overlap. The "320+ clubs across 39 states" → "400+ clubs across 41 states" copy edit touched ten blog pages including the shoes, NOX 18K, court-cost and positioning pages — one line each, none a ranking change, all noted so a crawl-date change on them next week is not read as a request.
- **No backlink visibility; Ahrefs retired** (standing): volume, SERP features and competitor columns in `rankings.csv` are blank. No competitive read of who sits above the advanced guide on `best padel rackets`, or of what absorbed the `bandeja` and `padel court dimensions` impressions.
- **Request Indexing remains a Dito click**; the URL Inspection API reads status only.
- **Worktree build note** (standing): APFS-clone `node_modules` (`cp -cR`) into the worktree; symlinks break Turbopack. Build 920 pages (917 last week; the 12-21 club batch added and removed routes), `links:audit` 2,030 paid links (Padel USA 127, Amazon 1,892, HEAD 10, US Padel Market 1), 0 unpaid, 0 missing `rel="sponsored"`.
- **Local `main` was five commits behind `origin/main` at run start** (today's club batch); pulled `--ff-only` before branching and again after the merge.
- The task file still says "drive GSC through Chrome"; the run used the service-account API. The 09-14 skill-file edits remain uncommitted — eighteenth run.

---

## 6. Next run checklist (2026-12-28)

1. **Status dashboard first:** has the "January 2027 core update" ended? If not, every read below carries it; if yes, note the end date and treat 12-19 → 12-25 as a Christmas week, not a clean one.
2. **Site clicks:** 495 (series 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457 → 404 → 396 → 495), position 11.08. US 212. Cohorts: racket 211 @ 10.6, state 110 @ 7.9, city 58 @ 10.9, courts 55 @ 12.8, review 18, home 13, near 13, blog-other 10 @ 15.3. Expect a Christmas-week drop across the board; compare against the daily series, not the weekly total.
3. **Indexing first:** inspect control / teardrop / bandeja — crawled? **If the control page is still uncrawled, ship nothing from the refresh order** (14-day rule) and say so again. If it was crawled, ship SEO-DECAY-010 #4 (shoes) and set the control judgement for two weeks after its crawl date.
4. **SEO-DECAY-010 #1 (intermediate) — FULL READ.** Baselines: page 14 / 653 @ 11.6 (28d 26 / 1,522 @ 19.8); head terms 16.7 / 17.0 / 14.8; question query 0 / 104 @ 5.7. Pre-update: 95 / 3,464 @ 9.0 per 28d. Decision rule from 12-14: head terms still above 25 → the next lever is an internal-link/anchor audit, not content; head terms under 20 with clicks rising → the refresh worked, record and move on.
5. **SEO-DECAY-010 #3 baselines:** round (crawled 12-16) 1 / 160 @ 14.1, `round padel rackets` 0 / 36 @ 33.6, `best round padel racket` 0 / 9 @ 9.1 — record only, judge 01-04; teardrop (uncrawled) 3 / 126 @ 22.2, `best teardrop padel racket` 1 / 14 @ 5.9, `teardrop padel racket` 0 / 23 @ 49.2.
6. **SEO-DECAY-010 #2 (control):** 9 / 170 @ 8.9; 28d 21 / 623 @ 8.9. Old page until crawled.
7. **SEO-CTR-009 (bandeja title):** crawled? Baselines: page 0 / 184 @ 7.7; `bandeja` 0 / 33 @ 6.5; `bandeja padel` 0 / 37 @ 7.6. Report impressions and CTR separately; judge 01-04 at the earliest.
8. **SEO-CTR-008 / shoes page:** 6 / 1,061 @ 12.9; `best padel shoes` 1 / 130 @ 23.2; question-form 487 / 0. Ship the refresh only under rule 3.
9. **SEO-CANNIBAL-002:** record only. Page 0 / 121 @ 37.1; `padel gifts` 0 / 15 @ 44.8. January 11 is the decision.
10. **SEO-CANNIBAL-003:** did Dito pick (a)/(b)/(c)? Guides 1 click/week, 28d 17; WPB guide 0 / 414 @ 7.4 (fan-out cluster).
11. **Watch:** lightweight 41 / 708 @ 5.1 (does the best week hold?); spin 23 / 495 @ 5.1 (watch closed unless < 10 again); advanced 43 / 1,333 @ 7.5 and `best padel rackets` 5 / 170 @ 7.7; women 17 / 440 @ 8.4; intermediate (item 4); beginners 6 / 364 @ 26.4 and the 2026 guide 0 / 150 @ 24.2 (did the reshuffle hold or revert?); dimensions 0 / 273 @ 14.2 (under 300 impressions again = pattern with bandeja); `/new-york` 41 / 1,258 @ 6.7; `/california/los-angeles` 16 / 1,014 @ 10.1; `/illinois/chicago` 0 / 326 @ 16.2; Cascadia 1 / 29 @ 3.9; `/state-of-us-padel-2026` 1 / 157 @ 6.5; glossary 1 / 378 @ 8.0.
12. **Indexing:** the seven wave-1 URLs (requested? crawl dates); the seven 12-21 clubs (indexed unaided?); PR #31 merged?
13. **Do not touch:** every other `/blog/*` page created before 2026-08-28 (one refresh per run, in §4 order, under the 14-day rule), the club templates, `/padel-near/*`, court-cost, club titles, the `padel court` theory, `/blog/padel-gifts` content until 01-11, the city intro sentence (closed), the five racket gainers and the pre-August pages that jumped on the reshuffle, `/blog/padel-court-dimensions` title, `/blog/padel-bandeja-explained` (test running), anything in response to the January rollout.
