# SEO Improver — weekly report, 2026-11-23

**PR this run:** none. The site is inside Google's **November 2026 core update** (released 2026-11-10 10:07 PST, "may take up to 2 weeks", still open on the Search Status Dashboard at run time). Every content page that lost rank lost it in one step on 11-14; editing those pages before the rollout closes produces a change nobody can read. The two actions this update calls for are written up below with the evidence ready (§4), one of them needs Dito's decision.

**Property:** `sc-domain:padelcourtsfinder.com`
**Measured window:** 2026-10-24 → 2026-11-20 (28 days) vs 2026-09-26 → 2026-10-23
**Clean 7-day read:** 2026-11-14 → 2026-11-20 vs 2026-11-07 → 2026-11-13 (non-overlapping, both Saturday → Friday)
**Prior run:** 2026-11-16
**Data source:** Google Search Console HTTP API via `~/.claude/scripts/gsc_query.py`. Pulled 11-23 ~07:30 ET; data ran through 11-21 (76 clicks, Saturday, treated as partial and excluded from every comparison). Every pull used a limit above the row count returned (616 / 622 pages, 2,437 / 2,898 queries and 4,036 / 4,807 query×page rows for the 7-day reads; 737 / 746 pages, 5,157 / 5,291 queries, 10,327 / 10,752 query×page rows for the 28-day compare; a 21-day date×page pull of 11-01 → 11-21 for the daily cohort series). www and non-www rows merged per path. URL Inspection API for 24 URLs. One web search (core-update dates) and two reads of status.search.google.com. No browser use.

---

## 1. Executive summary

**Clicks 414 (−160, −28%)** on 28,359 impressions (−22%), CTR 1.46% (from 1.58%), position 10.67 (from 9.26). The eight-week series is 718 → 598 → 566 → 611 → 548 → 603 → 574 → **414**: the first week outside the 550–610 band since September, and the lowest week on record. The 28-day view is **2,139 clicks (−354, −14%)** on 136,678 impressions (−9%), position 9.50 (from 8.71); last week the 28-day gap was −9% and narrowing. Mobile 280 (387), desktop 128 (185); US 224 (321), UK 28 (42).

**Cause: Google's November 2026 core update, confirmed by timing and shape.** Google released it on 11-10. On this site every content cohort took a one-day step down on **11-14** and stayed there: impression-weighted position racket guides 11.8 → 16.2, other blog 13.5 → 20.5, reviews 9.6 → 13.1, club pages 11.0 → 14.9 (11-13 → 11-14), with no recovery through 11-21. The directory did the opposite: **state pages +16 clicks (116, CTR 2.95% → 3.50%), city pages +7 (83, position 10.9 → 9.8), `/padel-near/*` +2.** The loss is entirely `/blog/*` and `/courts/*`: other blog −65 clicks (76 → 11), club pages −57 (117 → 60), reviews −32 (41 → 9), racket guides −31 (122 → 91). Nothing shipped to those pages in the window that could do this (§3 confounders), robots/canonicals/titles check out on every hit page, and the pages that held are exactly the ones built or rewritten since late September.

**Shipped:** nothing to site code, on purpose. SEO-DECAY-008 closed (state CTR recovered to 5.47%). SEO-DECAY-006 is live, recrawled on Miami (11-18) and Austin (11-19), and the city cohort moved the right way (§3). `/blog/padel-gifts` was finally crawled this morning (11-23 11:31 UTC) after 25 days.

**The single most important action:** nothing on the content pages until the Search Status Dashboard marks the update complete (check `status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history`; past November updates ran 23–26 days, so ~12-03 to 12-06). Then the post-rollout read on 11-30 or 12-07 decides the refresh order in §4 (SEO-DECAY-010). **Dito, this week (5 clicks):** the indexing queue in §4b — Diablo, Phantom and Vitesse were not requested last week and are still unindexed at 23–24 days; the shoes and bandeja pages have now waited 12 and 23 days for a natural recrawl of PRs #26 / #27 and should be requested too.

---

## 2. Movement since last run

| Cohort | 7d clicks | Δ vs prior 7d | 7d impr (prior) | 7d CTR (prior) | 7d pos (prior) | pages w/ click (prior) | 28d clicks | Δ vs prior 28d | 28d pos (prior) |
|---|---:|---:|---|---|---|---|---:|---:|---|
| state | 116 | **+16** | 3,317 (3,387) | 3.50% (2.95%) | 7.7 (7.9) | 19 (18) | 428 | −105 | 7.7 (6.8) |
| racket guides (broad + modifier) | 91 | **−31** | 4,084 (5,587) | 2.23% (2.18%) | **14.8 (10.3)** | 14 (15) | 501 | −3 | 11.4 (10.7) |
| city | 83 | +7 | 5,232 (5,422) | 1.59% (1.40%) | 9.8 (10.9) | 23 (24) | 309 | −66 | 10.4 (8.2) |
| `/courts/*` | 60 | **−57** | 10,003 (13,923) | 0.60% (0.84%) | 11.3 (10.2) | **43 (68)** | 402 | −52 | 10.1 (9.2) |
| `/padel-near/*` | 18 | +2 | 378 (366) | 4.76% (4.37%) | 6.6 (7.3) | 12 (13) | 65 | −16 | 7.2 (7.7) |
| homepage | 17 | −6 | 596 (592) | 2.85% (3.89%) | 8.2 (7.3) | 1 | 67 | +1 | 7.8 (8.8) |
| `/blog/*` other (how-to, city guides) | 11 | **−65** | 3,297 (6,144) | 0.33% (1.24%) | **15.4 (11.2)** | **8 (19)** | 230 | −31 | 11.8 (9.6) |
| `*-review` | 9 | **−32** | 940 (1,451) | 0.96% (2.83%) | 11.1 (9.0) | 6 (9) | 113 | −77 | 9.2 (8.2) |
| other | 10 | +4 | 1,500 (1,087) | 0.67% (0.55%) | 12.7 (14.2) | 4 (5) | 28 | −7 | 13.8 (14.9) |

### Daily clicks by cohort (the step is on 11-14)

| Date | racket | courts | state | blog-other | city | review | home | near |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 11-10 Tue | 13 | 24 | 13 | 16 | 10 | 13 | 3 | 3 |
| 11-11 Wed | 20 | 26 | 18 | 8 | 11 | 4 | 2 | 0 |
| 11-12 Thu | 16 | 8 | 12 | 11 | 15 | 2 | 2 | 2 |
| 11-13 Fri | 20 | 12 | 16 | 10 | 8 | 2 | 6 | 2 |
| **11-14 Sat** | 10 | 14 | 16 | **0** | 15 | **0** | 1 | 2 |
| 11-15 Sun | 14 | 8 | 29 | 2 | 18 | 1 | 4 | 1 |
| 11-16 Mon | 20 | 6 | 21 | 3 | 14 | 3 | 5 | 6 |
| 11-17 Tue | 11 | 13 | 18 | 2 | 12 | 1 | 1 | 3 |
| 11-18 Wed | 10 | 9 | 13 | 1 | 11 | 2 | 2 | 3 |
| 11-19 Thu | 16 | 4 | 11 | 2 | 7 | 2 | 3 | 0 |
| 11-20 Fri | 10 | 6 | 8 | 1 | 6 | 0 | 1 | 3 |
| 11-21 Sat (partial) | 20 | 9 | 20 | 4 | 12 | 3 | 2 | 5 |

Other-blog impressions ran 850–1,000 a day through 11-13 and 370–650 a day from 11-14; racket-guide impressions 670–920 → 540–650; club pages 1,600–2,200 → 1,250–1,660. State and city impressions did not move.

### Which blog pages held and which collapsed (7d impressions, this week ÷ last week)

| Page | 7d clicks (prior) | Impr ratio | Pos (prior) | Created | Last substantive edit |
|---|---|---:|---|---|---|
| `/blog/best-padel-clubs-chicago` | 1 (10) | 0.06 | 7.5 (5.8) | 2025-10 | 2026-07-05 |
| `/blog/best-padel-clubs-san-francisco` | 0 (9) | 0.09 | 29.5 (7.7) | 2025-10 | 2026-07-05 |
| `/blog/best-padel-clubs-miami` | 1 (5) | 0.15 | 40.4 (11.4) | 2025-10 | 2026-10-09 |
| `/blog/best-padel-clubs-phoenix` | 0 (11) | 0.17 | 11.3 (5.9) | 2025-10 | 2026-07-05 |
| `/blog/best-padel-rackets-power` | 0 (3) | 0.15 | 22.8 (8.5) | 2026-07 | 2026-10-14 |
| `/blog/padel-positioning-guide` | 1 (8) | 0.22 | 6.5 (6.0) | 2026-07 | 2026-07-04 |
| `/blog/nox-at10-genius-18k-review` | 0 (11) | 0.31 | **29.1 (11.5)** | 2026-07 | 2026-07-05 |
| `/blog/best-padel-rackets-intermediate` | 0 (14) | 0.32 | **25.0 (8.8)** | 2026-03 | 2026-10-14 |
| `/blog/best-padel-rackets-control` | 9 (25) | 0.35 | 6.6 (7.0) | 2026-07 | 2026-10-14 |
| `/blog/padel-court-cost` | 0 (0) | 0.37 | 23.4 (12.1) | 2026-07 | 2026-09-21 |
| `/blog/best-padel-rackets-beginners` | 2 (1) | 0.40 | 60.5 (20.3) | 2026-03 | 2026-10-14 |
| `/blog/best-teardrop-padel-rackets` | 2 (7) | 0.41 | **24.1 (9.7)** | 2026-07-31 | 2026-07-31 |
| `/blog/best-padel-rackets-2026` | 2 (3) | 0.44 | 44.8 (17.6) | 2026-03 | 2026-10-14 |
| `/blog/best-padel-shoes` | 0 (8) | 0.51 | **23.2 (12.2)** | 2026-07 | 2026-10-08 |
| `/blog/best-budget-padel-rackets` | 4 (5) | 0.82 | 9.6 (9.2) | 2026-09-28 | 2026-10-15 |
| `/blog/best-nox-padel-rackets` | 14 (11) | 0.96 | 7.1 (7.4) | 2026-10-05 | 2026-10-15 |
| `/blog/best-padel-rackets-tennis-elbow` | 15 (16) | 0.96 | 6.1 (6.5) | 2026-08-28 | 2026-08-28 |
| `/blog/padel-court-dimensions` | 2 (3) | 0.99 | 9.1 (11.3) | 2026-10-31 | 2026-10-31 |
| `/blog/best-wilson-padel-rackets` | 2 (5) | 1.00 | 9.2 (7.7) | 2026-10-19 | 2026-10-19 |
| `/blog/padel-scoring-explained` | 1 (0) | 1.04 | 8.2 (8.3) | 2026-10-31 | 2026-10-31 |
| `/blog/best-lightweight-padel-rackets` | 18 (14) | 1.29 | 6.6 (6.9) | 2026-10-12 | 2026-10-14 |
| `/blog/best-padel-rackets-advanced` | 4 (3) | 1.32 | 17.7 (8.2) | 2026-09-14 | 2026-10-14 |
| `/blog/padel-bandeja-explained` | 3 (4) | 1.46 | 6.3 (7.0) | 2026-07 | **2026-10-31 rewrite** |
| `/blog/best-padel-rackets-spin` | 16 (11) | 1.74 | 5.8 (6.1) | 2026-10-26 | 2026-10-26 |

The line is clean: every page **created or fully rewritten from 2026-08-28 on held or gained** (tennis elbow, tennis players, Optix and Extreme Evo reviews, budget, NOX, lightweight, Wilson, spin, bandeja, scoring, dimensions). Every page created before August with only link/price touch-ups since (the 10-14 and 10-23 paid-link passes count ≥40 lines but changed no prose) **lost 50–95% of impressions and 8–40 positions.** The 2025 city-guide posts are the oldest content on the site and lost the most. Control is the one partial exception: impressions −65% but position held at 6.6 and it still took 9 clicks.

### Biggest 7-day page movements

| Page | Clicks | Δ | Impr | Pos (prior) | Note |
|---|---:|---:|---:|---|---|
| `/georgia/atlanta` | 9 | +6 | 260 | 8.2 (10.3) | `padel atlanta` 3 / 41 @ 6.0 (1 / 46 @ 9.3) |
| `/california/los-angeles` | 30 | +5 | 1,169 | 9.9 (9.1) | largest page on the site this week |
| `/california`, `/georgia`, `/pennsylvania` | 9, 6, 5 | +5 each | | | state cohort broad-based |
| `/blog/best-padel-rackets-spin` | 16 | +5 | 455 | 5.8 (6.1) | impressions +74%; best week of its series |
| `/blog/best-lightweight-padel-rackets` | 18 | +4 | 495 | 6.6 (6.9) | |
| `/florida/fort-lauderdale` | 6 | +4 | 163 | 6.4 (5.0) | |
| `/get-started/glossary` | 5 | +3 | 675 | 6.8 (8.0) | impressions doubled through the update |
| `/blog/best-nox-padel-rackets` | 14 | +3 | 559 | 7.1 (7.4) | |
| `/blog/best-padel-rackets-control` | 9 | **−16** | 205 | 6.6 (7.0) | `best control padel racket` 0 / 13 @ 5.8 (7 / 28 @ 5.5) — rank held, impressions −65% |
| `/blog/best-padel-rackets-intermediate` | 0 | **−14** | 246 | **25.0 (8.8)** | `what is the best padel racket for intermediate players?` 0 / 21 @ 5.3 (0 / 157 @ 5.9) |
| `/courts/cascadia-padel` | 5 | −13 | 36 | 4.3 (2.2) | last week's name spike unwinding |
| `/blog/nox-at10-genius-18k-review` | 0 | −11 | 137 | **29.1 (11.5)** | `nox at10 genius 18k` 0 / 31 @ 58.6 |
| `/blog/best-padel-clubs-phoenix` | 0 | −11 | 32 | 11.3 (5.9) | `padel phoenix` 0 / 9 @ 7.2 (1 / 22 @ 3.7) — the query's impressions fell, no page replaced it |
| `/blog/best-padel-clubs-chicago`, `-san-francisco` | 1, 0 | −9 each | 19, 28 | | `padel chicago` moved from the guide (4 / 77 @ 5.5) to `/illinois/chicago` (0 / 17 @ 9.5) at a quarter of the impressions |
| `/blog/best-padel-shoes` | 0 | −8 | 474 | **23.2 (12.2)** | `best padel shoes` 0 / 38 @ 47.5 (1 / 89 @ 16.4); the question queries held (`who makes lightweight shoes…` 0 / 96 @ 5.9) |
| `/blog/padel-positioning-guide` | 1 | −7 | 95 | 6.5 (6.0) | rank held, impressions −78% |
| `/blog/wilson-bela-v3-review` | 0 | −7 | 140 | 5.9 (6.9) | rank up, clicks gone |
| `/florida/orlando` | 0 | −6 | 253 | 7.4 (7.3) | the one directory page down |
| `/` | 17 | −6 | 596 | 8.2 (7.3) | `padel courts near me` 2 / 65 @ 8.2 (3 / 55 @ 6.5) |
| `/blog/best-teardrop-padel-rackets` | 2 | −5 | 106 | **24.1 (9.7)** | SEO-DECAY-009 |

### Tracked keywords (`rankings.csv`, 77 rows, 28d position vs prior 28d)

11 gained · 21 flat · 43 lost · 1 new · 1 dropped. Seeds: `padel courts near me` 6.2 (5.9) 55 clicks; `padel near me` 6.0 (6.2) 51; `best padel racket` 38.9 (27.8); `best padel racket for beginners` 26.9 (17.6); `padel court cost` 15.9 (15.1); `padel vs pickleball` 29.9 (25.3); `indoor padel courts` 14.5 (9.0); `what is padel` no row; `padel racket review` dropped (8 → no impressions). Gains: `bandeja padel` 7.3 (11.8), `best padel rackets for advanced players` 14.8 (19.1), `padel courts houston` 5.8 (7.6), `padel courts los angeles` 7.5 (9.3), `bandeja` 8.7 (10.3). Losses, all on pre-August content: `best padel rackets for beginners` 39.1 (14.2), `best beginner padel racket` 30.9 (12.1), `nox at10 genius 18k` 28.2 (12.4), `best padel racket 2026` 29.5 (15.0), `best padel racket` 38.9 (27.8), `padel courts chicago` 19.7 (10.5). New: `what is the best padel racket for intermediate players?` 5.8 (183 impressions, 0 clicks).

---

## 3. Did last week's changes work

| ID | Status | Verdict |
|---|---|---|
| **SEO-DECAY-006** (city intro sentence, PR #28, `5b97bb4`) | **Live, recrawled, moving the right way — judge 11-30 as planned** | Live text on `/florida/miami`: "Miami has 19 open padel clubs with 109+ indoor and outdoor courts. Compare price per player, hours and courts, then book." Miami recrawled 11-18, Austin 11-19 (both after the 11-16 deploy). City cohort 83 clicks (+7), CTR 1.40% → 1.59%, position 10.9 → 9.8; matched query×page 30 / 1,336 @ 9.2 / 2.25% vs 23 / 1,391 @ 8.6 / 1.65% (this run's matcher is broader than last week's 11.0 figure; the page-level cohort numbers are the comparable ones). Pages: Austin 12.9 (14.8), Chicago 10.0 (16.6), Dallas 13.5 (27.9), Brooklyn 8.4 (10.4), Houston 8.0 (10.4), `/new-york/new-york` 16.8 (31.2), LA 9.9 (9.1), Miami 10.3 (10.3). `padel el paso` **3 / 34 @ 9.4** (0 / 31) — first clicks. `padel miami` 1 / 33 @ 11.3 (0 / 117 @ 9.8) — the query's impressions fell 72% site-wide (the guide post that also showed for it is gone), so its CTR gain is on a small base. **Confounder:** the city cohort is on the winning side of the core update; credit for the sentence cannot be separated from that until the rollout closes. Both trigger conditions (≥10, ≤1.3%) are no longer met |
| **SEO-CANNIBAL-002** (`/blog/padel-gifts`, PR #25 + Dito's rebuild) | **Crawled 2026-11-23 11:31 UTC** — the test starts now | Last crawl before that was 10-29. Everything below is still the old page, and worse than last week because the old page is pre-August content: page 0 / 97 @ 29.3 (0 / 124 @ 29.0); gift queries on the page 0 / 66 @ 37.6; gift queries site-wide **0 / 126 @ 41.0** (0 / 223 @ 26.8), 28d 0 / 732 @ 26.2 vs 1 / 542 @ 15.3. Mother's Day 0 / 64 @ 44.0 (0 / 165 @ 18.6). Dito's 11-22 image/badge commit (`b9f8a9c`) is in the crawled copy. First real read 11-30 |
| **SEO-STRIKE-006** (bandeja question heading, PR #27) | **Still not crawled** (last 10-31) — but the 10-31 rewrite is one of the update's winners | Page **3 / 963 @ 6.3** (4 / 659 @ 7.0): impressions +46% while the rest of the blog fell by half. `bandeja padel` 0 / 105 @ 7.2 (2 / 99 @ 5.7); `bandeja` 0 / 163 @ 9.0 (0 / 145 @ 8.7); `what is bandeja` 0 / 14 @ 6.4. 28d `bandeja padel` 7.3 (11.8), `bandeja` 8.7 (10.3). The heading itself has had 12 days with no recrawl → request it (§4b). No edits |
| **SEO-CTR-008** (shoes Q&A block, PR #26) | **Not crawled** (last 11-09) and the page collapsed on 11-14 | 0 / 474 @ 23.2 (8 / 935 @ 12.2); 28d 29 / 3,598 @ 13.5 (46 / 3,822). The PR is not the cause — Google has never seen it. Question queries held (`who makes lightweight shoes for competitive padel?` 0 / 96 @ 5.9; `where to find padel shoes with reinforced toes?` 7.6); the commercial head terms fell: `best padel shoes` 0 / 38 @ 47.5 (1 / 89 @ 16.4), `best padel shoes 2026` 0 / 79 @ 26.4 (1 / 169 @ 12.7). Request Indexing (§4b); judgement moves to the post-rollout read |
| **SEO-DECAY-008** (state CTR drop) | **CLOSED — one-week fluctuation** | State matched CTR **5.47% @ 6.7** (4.43% @ 6.1; the 11-16 figure was 3.28%); `/new-york` 53 / 1,269 @ 6.7; `padel nyc` **10 / 159 @ 4.1** (2 / 183 @ 3.6); `padel new york` 28d 18 clicks. Above the 4% close line; no SERP read needed |
| **SEO-DECAY-009** (teardrop + racket cohort drift) | **Trigger fired, cause reassigned** | Teardrop 2 / 106 @ 24.1 (7 / 256 @ 9.7); round 1 / 48 @ 13.9; cohort 14.8. The pre-committed refresh is the right remedy but the cause is the core update, not slow drift, so it folds into SEO-DECAY-010's refresh order and waits for the rollout to close |
| **SEO-CONTENT-010 / -009 / -008** (lightweight, NOX, budget) | Held through the update | 18 / 495 @ 6.6 (14 / 384); 14 / 559 @ 7.1 (11 / 585); 4 / 274 @ 9.6 (5 / 336). 28d 67 / 38 / 21 clicks. Spin (closed) 16 / 455 @ 5.8, 28d 51. Wilson (closed) 2 / 246 @ 9.2 |
| **SEO-DECAY-004 / -007 / -005** (beginners, 2026 guide, NOX 18K review) | Record | Beginners 2 / 230 @ 60.5; 2026 guide 2 / 130 @ 44.8; NOX 18K 0 / 137 @ 29.1 (11 / 438 @ 11.5). The model-year family is now also the core-update family; the January year-swap plan stands and now has a refresh attached |
| **Dito's 10-31 content** | Winners | Scoring 1 / 349 @ 8.2; dimensions 2 / 400 @ 9.1 (11.3); glossary 5 / 675 @ 6.8 (2 / 342 @ 8.0). `/blog/padel-vs-pickleball` 0 / 4 @ 21.0 (0 / 29 @ 8.9; 0 / 88 the week before) — impressions have gone to zero; the 10-31 rewrite has not taken, read again post-rollout |
| **Club-page cohort** | Hit, less than the blog | 60 clicks (−57), 43 pages with a click (68), impressions −28%, position 10.2 → 11.3 (14.9 on 11-14 itself). Club-name queries lost impressions, not rank: `lobbs padel` 0 / 12 @ 9.8 (0 / 103 @ 6.6), `padel x miami` 0 / 31 @ 8.2 (0 / 103), `padel haus atlanta` 0 / 11 @ 13.9 (0 / 71). 28d 402 vs 454 |
| **SEO-INDEX** (club rule) | Rule holds; three stragglers unrequested | Diablo (24 days) and Phantom (23) still "Discovered – currently not indexed", Vitesse (23) "URL is unknown" — the 11-16 queue was not actioned. Meanwhile Quail Valley (11-16) indexed, crawled the day it shipped; Boca Paddle, Quail Creek CC, M Padel Minneapolis and Cincinnati Sports Club (pushed 11-23 05:22 ET) were all **indexed and crawled by 10:30 UTC the same morning**. Club pages index unaided within hours when linked from a city page; the three stragglers are the exceptions and need the button |

**Confounders this week.** The core update dominates everything. Site-side: PR #28 (11-16, city template only — the cohort that gained); Dito's gift-guide image commit `b9f8a9c` (11-22, outside the window); the 11-17 Metalbone price edit (`gift-guide-2026.ts`); the 11-23 club-finder batch (after the window). Nothing touched `/blog/*` prose, `/courts/*` templates, `robots.txt`, canonicals or `next.config.ts` inside the window (the 11-11 gift rebuild's `next.config.ts` diff is empty on inspection). All eight hit pages checked return 200, declare their own canonical, carry no robots meta, and tag every Amazon/Padel USA link `rel="sponsored nofollow"`.

---

## 4. This week's improvements

Ordered by what it is worth doing now versus after the rollout. Nothing shipped to site code this run; the reasons are in each item.

### SEO-DECAY-010 — November 2026 core update: the pre-August content was demoted *(DIAGNOSIS; refresh plan armed, fires post-rollout)*

**Evidence.** §1–§2: one-day step on 11-14 across racket guides, other blog, reviews and club pages; directory cohorts flat to up; held-vs-collapsed splits on content age (every page created or rewritten from 08-28 on held; every pre-August page with only link/price touch-ups since lost 50–95% of impressions). Google's status dashboard: update released 11-10, rollout window "up to 2 weeks", no end logged at run time.

**Why not edit now.** Google's own core-update guidance is to assess after the rollout completes; rank is still moving daily (intermediate 18.3 → 33.7 → 28.1 across 11-18 → 11-21). An edit shipped into that cannot be read on 11-30, and the one thing this loop must not do is edit a page and then not know what happened. The pages that held show the fix does not need guessing: the September–October template (specific modifier, current prices from live store pages, a named pick per use case, FAQ with schema, a short "how we tested" block) survived intact.

**Change (post-rollout, one PR per page, order by 28d clicks at stake).**
1. `/blog/best-padel-rackets-intermediate` (28d 53, was 106; position 25.0) — full rewrite in the spin/lightweight template. Keep the FAQ H3 that owns the 183-impression question query.
2. `/blog/best-padel-rackets-control` (28d 83; rank held at 6.6 but impressions −65%) — refresh picks and prices; lighter touch.
3. `/blog/best-teardrop-padel-rackets` and `/blog/best-round-padel-rackets` (SEO-DECAY-009's pre-committed refresh).
4. `/blog/best-padel-shoes` (28d 29; 3,598 impressions) — after PR #26 is read.
5. `/blog/nox-at10-genius-18k-review` (28d 26, was 73) — rewrite against the current model year; coordinate with the January year-swap.
6. `/blog/best-padel-rackets-beginners` and `/blog/best-padel-rackets-2026` — the 10-12 do-not-touch decision was made under a different cause (model-year decay); it is re-opened by the update, but still waits for January so the year swap and the refresh land once.
Each refresh: prices only from live booking/store pages (data-accuracy rule), no title-year change before January, build in a worktree, PR + self-merge. **Expected effect.** Core-update losses recover at the next core update or at a substantial recrawl of improved content, whichever comes first; the realistic target is the pre-11-14 band (550–610 clicks a week) by late January, not next week.

**Trigger.** Status dashboard shows the update ended → the next run does the post-rollout read and ships #1.

### SEO-CANNIBAL-003 — the 22 city-guide posts vs the city directory pages *(DECISION FOR DITO, post-rollout)*

**Evidence.** The `/blog/best-padel-clubs-*` family (22 posts, created 2025-10 and 2026-03, last substantive edit 07-05) is the oldest content on the site and lost the most: **51 → 3 clicks this week**, 135 clicks on 28 days (145 prior). Before 11-14 they out-earned their directory twins on the city-name queries (`padel chicago` guide 4 / 77 @ 5.5 vs `/illinois/chicago` 0 / 3; `padel phoenix` guide 1 / 22 @ 3.7 vs `/arizona/phoenix` nothing; `padel san francisco` guide 1 / 56 @ 6.1 vs `/california/san-francisco` 0 / 7 @ 15.0). After 11-14 Google dropped the guides and did **not** hand the query to the twin at the same rank: `padel chicago` now shows `/illinois/chicago` at 0 / 17 @ 9.5 — a quarter of the impressions, four places lower.

| Guide | 28d clicks (prior) | Twin | Twin 28d |
|---|---|---|---|
| phoenix | 27 (26) | `/arizona/phoenix` | 0 / 5 @ 9.8 |
| chicago | 21 (22) | `/illinois/chicago` | 10 / 818 @ 13.7 |
| miami | 18 (26) | `/florida/miami` | 16 / 1,343 @ 10.2 |
| san-francisco | 16 (14) | `/california/san-francisco` | 1 / 133 @ 11.3 |
| new-jersey | 9 (10) | `/new-jersey` | 25 / 717 @ 8.6 |
| dallas | 8 (5) | `/texas/dallas` | 0 / 367 @ 19.1 |
| atlanta | 6 (8) | `/georgia/atlanta` | 25 / 944 @ 9.5 |
| los-angeles, charlotte, nyc, houston, austin, philadelphia, ohio, san-diego | 2–5 each | twins exist except nyc / ohio | |
| boca-raton, brooklyn, fort-lauderdale, orlando, san-antonio, tucson, west-palm-beach | 0–1 each | partial | |

**Options.** (a) Rewrite the seven guides with ≥8 clicks in the October template as genuinely different pages (editorial "best clubs" ranking with visits, prices, who each club suits — the directory page is a list, the guide is an opinion) and 301 the fifteen sub-5-click ones to their twin or state page. (b) 301 all twins now and give the directory pages the guides' inbound links and the one-paragraph "best for…" verdicts. (c) Leave them. **Recommendation: (a)**, because pre-update the guides were the better-ranking page for the city-name query in five of seven cities and Phoenix has no ranking twin at all; (b) would have cost ~50 clicks a week before 11-14 and the directory twins are not ranking for those queries today. Needs Dito's yes on the split (which seven to keep) before anything is built; the rewrites are content sessions, not loop fixes.

### SEO-CANNIBAL-002 — gifts *(read 11-30; crawled today)*

No change. The page Google indexed this morning is Dito's full rebuild plus PR #25's links. Baselines for 11-30 are the old page's: 0 / 97 @ 29.3; gift queries site-wide 0 / 126 @ 41.0 (28d 0 / 732 @ 26.2); Mother's Day 0 / 64 @ 44.0. If the rebuilt page is itself demoted with the rest of the pre-August family (it was created 07-31), the rebuild date (11-11) is the counter-evidence to watch.

### SEO-DECAY-006 — city intro sentence *(on track; judge 11-30)*

Cohort position 10.9 → 9.8 and CTR 1.40% → 1.59% in week one, both trigger conditions cleared, `padel el paso` took its first clicks. Judge 11-30 as pre-committed; if the cohort is still under 10 / over 1.5% then, close as working with the core-update caveat recorded. The structural follow-up (club list before prose) stays shelved.

### SEO-DECAY-008 — CLOSED

State matched CTR 5.47% at 6.7; the 11-09 → 11-13 dip was a one-week fluctuation. No SERP read.

### Not acted, on purpose

- **Every pre-August blog page** — SEO-DECAY-010: no edits during the rollout.
- **`/blog/padel-vs-pickleball`** at 4 impressions — the rewrite has not taken, but it is a pre-August URL and reads the same as the rest post-rollout.
- **Club-name CTR gap, `padel court`, court-cost, `/padel-near/*`, club titles, the four broad racket guides** — standing do-not-reopen list, now with the January refresh attached to the broad guides.
- **GEO / question-form queries** — 748 impressions, 3 clicks this week (835 / 4). `what is the best padel racket for intermediate players?` fell 157 → 21 impressions with the page; the question itself still ranks 5.3 when it shows.
- **The 11-21 bounce** (76 clicks, racket 20, state 20) — one partial Saturday; not a recovery signal until the Monday–Friday run confirms it.

---

## 4b. Indexing queue

**Wave 1 — today, 5 requests (three club pages that have failed the two-week rule by a week, repeated from 11-16 because they were not actioned, plus the two 11-11 PRs Google has not recrawled in 12 and 23 days):**

```
https://www.padelcourtsfinder.com/courts/diablo-padel
https://www.padelcourtsfinder.com/courts/phantom-padel
https://www.padelcourtsfinder.com/courts/vitesse-padel
https://www.padelcourtsfinder.com/blog/best-padel-shoes
https://www.padelcourtsfinder.com/blog/padel-bandeja-explained
```

**Do not request:** `/blog/padel-gifts` (crawled 11-23 11:31 UTC), Boca Paddle / Quail Creek CC / M Padel Minneapolis / Cincinnati Sports Club / Quail Valley (all indexed), the city pages (Miami and Austin recrawled 11-18/19; the template `lastmod` carries the rest), any pre-August blog page (requesting a recrawl mid-rollout changes nothing), `/spotlight/*` (noindex). No new `src/app/**/page.tsx` since 11-16; the only new URLs are the three data-driven club pages, already indexed.

**Sitemap:** three new club URLs since the 11-16 report (Boca Paddle, Quail Creek CC, M Padel Minneapolis) and the 11-23 page-date refresh. Resubmit `https://www.padelcourtsfinder.com/sitemap.xml` once.

---

## 5. Blockers and data caveats

- **Core update still rolling out** (status dashboard has no end date as of 11-23). Every position in this report is mid-rollout; the 7-day cohort numbers are the first full post-step week, not a settled level. Past November core updates ran 23–26 days, which puts the end around 12-03 to 12-06; the 11-30 run may still be inside it.
- **GSC data through 11-20 in the 7-day read;** 11-21 (76 clicks) excluded as partial. Last week's 7-day baseline (574 / 36,426) did not move on re-pull.
- **PRs #26 and #27 remain uncrawled** (shoes 11-09, bandeja 10-31). Neither can be judged; both are in the queue above.
- **The held-vs-collapsed split is observational.** Content age is the cleanest separator I can find in the repo history, but 24 pages is a small sample and the two cohorts also differ in topic mix (the newer pages are modifier guides; the older ones include reviews and city guides). It is a strong lead for the refresh order, not a proof.
- **No PR this run.** Deliberate (§4, SEO-DECAY-010), not a blocker. The teardrop/round refresh pre-committed on 11-16 is deferred with its reason recorded.
- **No backlink visibility; Ahrefs retired** (standing): volume, SERP features and competitor columns in `rankings.csv` are blank. No competitive read of who gained the positions the blog lost.
- **Local `main` was four commits behind `origin/main` at run start** (Dito's 11-22 gift images and the 11-23 club batch); pulled `--ff-only` before writing.
- The task file still says "drive GSC through Chrome"; the run used the service-account API. The 09-14 skill-file edits remain uncommitted — fourteenth run.

---

## 6. Next run checklist (2026-11-30)

1. **Status dashboard first:** has the November 2026 core update ended? If yes → post-rollout read and ship SEO-DECAY-010 #1 (intermediate rewrite) if Dito has not objected. If no → measure-only again on the blog, say so in one line.
2. **Site clicks:** 414 (series 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414). US 224. Cohorts: racket 91 @ 14.8, courts 60 @ 11.3, state 116, city 83 @ 9.8, blog-other 11 @ 15.4, review 9. Watch whether blog-other and review stay near zero.
3. **SEO-DECAY-006 judgement:** city cohort 83 / 5,232 @ 9.8 / 1.59%; `padel el paso` 3 / 34 @ 9.4; `padel miami` 1 / 33 @ 11.3; Austin 12.9, Chicago 10.0, Dallas 13.5. Under 10 / over 1.5% → close as working (core-update caveat).
4. **SEO-CANNIBAL-002 first real read** (crawled 11-23): page 0 / 97 @ 29.3; gift queries site-wide 0 / 126 @ 41.0; `padel gifts` 0 / 8 @ 32.1; `padel gifts for men` 0 / 11 @ 25.5; Mother's Day 0 / 64 @ 44.0.
5. **SEO-STRIKE-006 / SEO-CTR-008:** inspect both — were they requested and crawled? Bandeja 3 / 963 @ 6.3; shoes 0 / 474 @ 23.2.
6. **SEO-CANNIBAL-003:** did Dito pick option (a)/(b)/(c)? Guides 3 clicks/week; `padel chicago` on `/illinois/chicago` 0 / 17 @ 9.5; `padel phoenix` 0 / 9 @ 7.2.
7. **Indexing:** inspect Diablo, Phantom, Vitesse (requested 11-23?). Club rule stands: unaided within hours to two weeks; the three are exceptions.
8. **SEO-CONTENT-010/-009/-008:** 18 / 495 @ 6.6; 14 / 559 @ 7.1; 4 / 274 @ 9.6. Spin 16 / 455 @ 5.8.
9. **Dito's 10-31 content:** padel-vs-pickleball 0 / 4 @ 21.0; scoring 1 / 349 @ 8.2; dimensions 2 / 400 @ 9.1; glossary 5 / 675 @ 6.8.
10. **Do not touch during the rollout:** every `/blog/*` page created before 2026-08-28, the club templates, `/padel-near/*`, court-cost, club titles, the `padel court` theory, `/blog/padel-gifts` content (Dito's).
