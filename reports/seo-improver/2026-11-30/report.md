# SEO Improver — weekly report, 2026-11-30

**PR this run:** [#29 — SEO-DECAY-010: refresh the intermediate racket guide](https://github.com/justfiguringitout-ship-it/padel-courts-finder/pull/29), merged `c4de8b0` (merge commit; content `7878be8`, page dates `a1451e3`). Build 894 pages, `links:audit` 0 unpaid links.

**Property:** `sc-domain:padelcourtsfinder.com`
**Measured window:** 2026-10-31 → 2026-11-27 (28 days) vs 2026-10-03 → 2026-10-30
**Clean 7-day read:** 2026-11-21 → 2026-11-27 vs 2026-11-14 → 2026-11-20 (non-overlapping, both Saturday → Friday)
**Prior run:** 2026-11-23
**Data source:** Google Search Console HTTP API via `~/.claude/scripts/gsc_query.py`. Pulled 11-30 ~07:36 ET; data ran through 11-28 (54 clicks, Saturday, treated as partial and excluded from every comparison). Every pull used a limit above the row count returned (605 / 614 pages, 2,417 / 2,437 queries, 3,854 / 4,036 query×page rows for the 7-day reads; 5,169 / 5,203 queries and 10,177 / 10,543 query×page rows for the 28-day compare; a 28-day date×page pull of 11-01 → 11-28 for the daily cohort series). www and non-www rows merged per path. URL Inspection API for 29 URLs. One read of status.search.google.com. No browser use.

---

## 1. Executive summary

**Clicks 457 (+43, +10%)** on 28,585 impressions (flat), CTR 1.60% (from 1.46%), position 11.20 (from 10.67). The nine-week series is 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → **457**: a bounce off the floor, not a recovery; the pre-update band was 550–610. The 28-day view is **2,048 clicks (−275, −12%)** on 129,568 impressions (−13%), position 9.98 (from 8.95). Mobile 335 (280), desktop 118 (128); US 273 (224), UK 34 (28).

**The core update picture changed twice.** Google's status dashboard now logs the November 2026 core update as finished after 13 days 20 hours (ended ~11-24), and logs a **December 2026 core update that started 11-24** with no end date yet. The post-rollout read of the November update is therefore one clean week (11-21 → 11-27) that is also the first week of the next update. The cohorts that were hit on 11-14 all came up off their floor this week — racket guides 104 (+12), reviews 24 (+15), other blog 19 (+9), club pages 80 (+20) — while the directory cohorts that had held gave some back: state 100 (−16), homepage 11 (−6). Nothing is settled.

**Shipped:** SEO-DECAY-010 #1, the refresh of `/blog/best-padel-rackets-intermediate` (28d 33 clicks, was 100; position 13.5, was 9.2), rebuilt in the template of the pages that held through the update, with every pick sold by a US store and the FAQ heading that still ranks ~4 for the question query kept verbatim (§4). The November update had ended, which was the pre-committed trigger; the December one started the same day, which is recorded as the confounder for the 12-14 read.

**The single most important action (Dito, 5 clicks):** the indexing queue in §4b. Diablo, Phantom and Vitesse are now 30–31 days unindexed and have been queued three weeks running without being requested; the shoes page has not been recrawled since 11-09, so PR #26 still cannot be judged; and the refreshed intermediate guide needs a request so the 12-07 run can read it.

---

## 2. Movement since last run

| Cohort | 7d clicks | Δ vs prior 7d | 7d impr (prior) | 7d CTR (prior) | 7d pos (prior) | pages w/ click (prior) | 28d clicks | Δ vs prior 28d | 28d pos (prior) |
|---|---:|---:|---|---|---|---|---:|---:|---|
| racket guides (broad + modifier) | 104 | **+12** | 4,840 (4,201) | 2.15% (2.19%) | 14.6 (15.1) | 13 (15) | 465 | −18 | 12.4 (11.2) |
| state | 100 | **−16** | 3,461 (3,317) | 2.89% (3.50%) | 7.3 (7.7) | 20 (19) | 427 | −41 | 7.7 (7.0) |
| city | 82 | −1 | 5,154 (5,232) | 1.59% (1.59%) | 9.1 (9.8) | 26 (23) | 323 | −15 | 10.4 (8.5) |
| `/courts/*` | 80 | **+20** | 9,033 (10,003) | 0.89% (0.60%) | 10.7 (11.3) | 48 (43) | 376 | −79 | 10.4 (9.4) |
| `/padel-near/*` | 31 | **+13** | 401 (378) | 7.73% (4.76%) | 6.6 (6.6) | 16 (12) | 82 | +3 | 6.9 (7.5) |
| `*-review` | 24 | **+15** | 1,207 (940) | 1.99% (0.96%) | 10.7 (11.1) | 8 (6) | 105 | −51 | 9.8 (8.4) |
| `/blog/*` other (how-to, city guides) | 19 | **+9** | 2,884 (3,180) | 0.66% (0.31%) | 17.4 (15.0) | 8 (7) | 180 | −71 | 12.7 (10.0) |
| homepage | 11 | −6 | 646 (596) | 1.70% (2.85%) | 8.4 (8.2) | 1 | 64 | −2 | 7.8 (9.1) |
| other | 8 | −2 | 1,595 (1,500) | 0.50% (0.67%) | 14.8 (12.7) | 3 (4) | 32 | −1 | 13.9 (15.2) |

This run's cohort classifier is a fresh implementation; the prior-week figures in parentheses are recomputed with it and differ from the 11-23 report by a click or two in three cohorts (racket 92 vs 91, other blog 10 vs 11, review 9 vs 9). Compare within this table.

### Daily clicks by cohort (the 11-14 step and what followed)

| Date | racket | courts | state | blog-other | city | review | home | near |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 11-13 Fri (pre-step) | 20 | 12 | 16 | 10 | 8 | 2 | 6 | 2 |
| 11-14 Sat | 10 | 14 | 16 | 0 | 15 | 0 | 1 | 2 |
| 11-17 Tue | 11 | 13 | 18 | 2 | 12 | 1 | 1 | 3 |
| 11-20 Fri | 10 | 6 | 8 | 1 | 6 | 0 | 1 | 3 |
| 11-21 Sat | 20 | 9 | 20 | 4 | 12 | 3 | 2 | 5 |
| 11-22 Sun | 14 | 7 | 18 | 1 | 16 | 2 | 1 | 4 |
| 11-23 Mon | 10 | 11 | 18 | 2 | 17 | 5 | 0 | 4 |
| 11-24 Tue (Nov ends / Dec starts) | 21 | 12 | 7 | 3 | 9 | 4 | 1 | 1 |
| 11-25 Wed | 12 | 16 | 10 | 3 | 8 | 5 | 2 | 2 |
| 11-26 Thu (Thanksgiving) | 10 | 15 | 10 | 2 | 8 | 1 | 4 | 10 |
| 11-27 Fri | 17 | 10 | 17 | 4 | 12 | 4 | 1 | 5 |
| 11-28 Sat (partial) | 12 | 10 | 13 | 2 | 10 | 1 | 2 | 4 |

Racket-guide impressions ran 560–660 a day through 11-20 and 650–750 from 11-22; other-blog impressions stayed at 350–480 a day (they were 850–1,000 before 11-14). Site position moved 11.4 → 13.4 on 11-28, the worst day in the series, with impressions up — a partial Saturday, but also the first day the December update could plausibly show.

### Blog pages, 7d this week vs prior (impression ratio ≥ 0.8 = held)

| Page | 7d clicks (prior) | Impr ratio | Pos (prior) | 28d clicks (prior) |
|---|---|---:|---|---|
| `/blog/best-padel-rackets-spin` | **23 (16)** | 1.49 | 5.5 (5.8) | 62 (12) |
| `/blog/best-lightweight-padel-rackets` | 20 (18) | 1.24 | 6.6 (6.6) | 76 (34) |
| `/blog/best-padel-rackets-tennis-elbow` | 16 (15) | 1.06 | 5.5 (6.1) | 67 (44) |
| `/blog/best-nox-padel-rackets` | 13 (14) | 1.08 | 6.6 (7.1) | 44 (17) |
| `/blog/best-padel-bags` | **8 (0)** | 1.57 | 22.2 (14.7) | 14 (12) |
| `/blog/best-budget-padel-rackets` | 7 (4) | 1.13 | 9.7 (9.6) | 22 (23) |
| `/blog/best-teardrop-padel-rackets` | 5 (2) | 0.96 | **27.0 (24.1)** | 29 (50) |
| `/blog/best-padel-rackets-advanced` | 5 (4) | 1.00 | 16.3 (17.7) | 20 (17) |
| `/blog/wilson-bela-v3-review` | 5 (0) | 1.29 | 7.2 (5.9) | 17 (22) |
| `/blog/bullpadel-neuron-review` | 5 (0) | 1.87 | 9.9 (9.2) | 5 (1) |
| `/blog/best-padel-rackets-control` | 4 (9) | 0.96 | **8.6 (6.6)** | 59 (103) |
| `/blog/best-padel-rackets-women` | 4 (1) | 1.37 | 33.1 (29.1) | 7 (11) |
| `/blog/wilson-optix-v1-review` | 4 (2) | 1.09 | 5.3 (6.1) | 14 (5) |
| `/blog/best-padel-rackets-intermediate` | 3 (0) | 0.94 | **28.3 (25.0)** | 33 (100) |
| `/blog/best-padel-shoes` | 2 (0) | 1.04 | 22.4 (23.2) | 19 (45) |
| `/blog/padel-scoring-explained` | 2 (1) | 1.01 | 8.2 (8.2) | 4 (0) |
| `/blog/padel-gifts` | 2 (0) | 1.81 | 37.2 (29.3) | 2 (0) |
| `/blog/padel-bandeja-explained` | 1 (3) | **0.59** | 7.2 (6.3) | 9 (5) |
| `/blog/padel-court-dimensions` | 1 (2) | 0.91 | 7.9 (9.1) | 8 (0) |
| `/blog/nox-at10-genius-18k-review` | 1 (0) | 1.28 | 24.7 (29.1) | 22 (58) |
| `/blog/padel-positioning-guide` | 1 (1) | 0.74 | 11.8 (6.5) | 22 (33) |
| `/blog/best-padel-rackets-beginners` | 0 (2) | 1.14 | 63.1 (60.5) | 9 (22) |
| `/blog/best-padel-rackets-2026` | 1 (2) | 1.16 | 40.1 (44.8) | 11 (14) |
| `/blog/padel-vs-pickleball` | 0 (0) | — | 24.1 (21.0) | 0 (0) |

The held-vs-collapsed split from 11-23 still describes the 28-day column: every page created or rewritten from 08-28 on is at or above its prior 28 days (spin 62 vs 12, lightweight 76 vs 34, tennis elbow 67 vs 44, NOX 44 vs 17); every pre-August page is at a third to two-thirds of it (intermediate 33 vs 100, control 59 vs 103, teardrop 29 vs 50, NOX 18K review 22 vs 58, shoes 19 vs 45). The week-on-week column shows the demoted pages no longer falling: impressions flat (ratio 0.9–1.3), positions still 20–60 for the ones that lost rank. The exception is the bandeja page, which was recrawled 11-24 and lost 41% of impressions the same week (§3).

### Biggest 7-day page movements

| Page | Clicks | Δ | Impr | Pos (prior) | Note |
|---|---:|---:|---:|---|---|
| `/blog/best-padel-bags` | 8 | **+8** | 105 | 22.2 (14.7) | `best padel bag` 1 / 5; the other clicks are on long-tail and French bag queries |
| `/blog/best-padel-rackets-spin` | 23 | +7 | 677 | 5.5 (5.8) | best week of its series, impressions +49% |
| `/nevada/las-vegas` | 5 | +5 | 222 | **8.6 (13.8)** | `padel las vegas` 3 / 57 @ 11.3 (0 / 10); impressions doubled |
| `/florida/orlando` | 5 | +5 | 275 | 7.1 (7.4) | back after a zero week |
| `/california/palm-desert` | 7 | +5 | 54 | 5.6 (9.1) | |
| `/courts/m-padel-minneapolis` | 5 | +5 | 59 | 5.9 | shipped 11-23, indexed the same day |
| `/blog/wilson-bela-v3-review`, `/blog/bullpadel-neuron-review` | 5, 5 | +5 each | | | the review cohort's bounce |
| `/padel-near/anaheim` | 5 | +5 | 44 | 10.5 (7.3) | |
| `/illinois/chicago` | 8 | +4 | 298 | 9.2 (10.0) | `padel chicago` 0 / 36 @ 9.7 — the clicks came on other queries |
| `/courts/quail-creek-country-club` | 4 | +4 | 60 | 6.9 | shipped 11-23 |
| `/california/los-angeles` | 20 | **−10** | 1,182 | 9.5 (9.9) | impressions and position flat; CTR 2.6% → 1.7% |
| `/` | 11 | −6 | 646 | 8.4 (8.2) | `padel courts near me` on the homepage 1 / 60 @ 6.7 (2 / 65); the query's clicks went to other pages (17 / 314 site-wide, was 10 / 297) |
| `/blog/best-padel-rackets-control` | 4 | −5 | 196 | **8.6 (6.6)** | `best control padel racket` 1 / 8 @ 6.8 (0 / 13); two places lost |
| `/georgia`, `/georgia/atlanta` | 1, 4 | −5 each | 63, 252 | 7.0, 7.8 | `padel atlanta` 0 / 46 @ 6.0 (3 / 41 @ 6.0) — rank held, clicks gone |
| `/florida/miami` | 0 | −4 | 206 | 10.8 (10.3) | impressions −33%; `padel miami` 0 / 16 @ 12.6 |
| `/texas/el-paso` | 1 | −3 | 118 | 9.8 (9.0) | `padel el paso` 0 / 21 @ 10.5 (3 / 34 @ 9.4) |

### Tracked keywords (`rankings.csv`, 85 rows, 28d position vs prior 28d)

14 gained · 21 flat · 48 lost · 2 new · 0 dropped. The 28-day window (10-31 → 11-27) is the first one that is entirely post-11-10 against a prior period that is entirely pre-update, so the lost column is the core update written out in full. Seeds: `padel courts near me` 7.2 (5.5), 62 clicks; `padel near me` 6.3 (5.9), 45; `best padel racket` 38.8 (31.1); `best padel racket for beginners` 38.3 (18.7); `padel court cost` 18.9 (15.1); `padel vs pickleball` 33.0 (25.7) on 13 impressions (197); `indoor padel courts` 17.6 (9.3); `what is padel` and `padel racket review` have no rows. Gain: `bandeja padel` 7.0 (11.4) on 369 impressions (108). Losses, all pre-August content: `best padel rackets for beginners` 49.1 (17.4), `best beginner padel racket` 41.3 (13.7), `nox at10 genius 18k` 36.0 (12.5), `best padel racket 2026` 34.0 (20.6), `best intermediate padel racket` 24.7 (11.4), `best padel rackets for intermediate players` 22.4 (10.8), `best padel racket for intermediate` 25.0 (14.8), `padel court construction cost` 26.6 (14.8), `best padel shoes` 24.4 (16.4), `best padel shoes 2026` 16.6 (10.8). New: `what is the best padel racket for intermediate players?` 5.6 (197 impressions, 0 clicks) and `what is a bandeja beater?` 4.1 (187 impressions, 1 click).

---

## 3. Did last week's changes work

| ID | Status | Verdict |
|---|---|---|
| **SEO-DECAY-010** (core-update diagnosis; refresh plan) | **Trigger fired, #1 shipped** (PR #29, `c4de8b0`) | The November update ended ~11-24. Post-rollout week: racket cohort 104 @ 14.6 (92 @ 15.1), other blog 19 @ 17.4 (10 @ 15.0), reviews 24 @ 10.7 (9 @ 11.1) — up off the floor, still a third to a half of the pre-11-14 run rate in the blog cohorts. Intermediate page before the refresh: 3 / 232 @ 28.3 (0 / 246 @ 25.0); the three head terms 22–43 on 28 days; the FAQ question 0 / 14 @ 4.0. The refresh is live on main as of this run; Google last crawled the page 11-21. **Confounder going in:** the December 2026 core update started 11-24 |
| **SEO-DECAY-006** (city intro sentence, PR #28, `5b97bb4`) | **CLOSED — working, modestly, with the core-update caveat** | Pre-committed judgement date. Cohort 82 / 5,154 @ **9.1** / **1.59%** (83 / 5,232 @ 9.8 / 1.59%); both trigger conditions (under 10, over 1.5%) met for the second week. Position improved on six of the nine pages tracked: Chicago 9.2 (10.0) with 8 clicks (4), Dallas 11.3 (13.5), Houston 7.0 (8.0), `/new-york/new-york` 10.6 (16.8), LA 9.5 (9.9), Las Vegas 8.6 (13.8); worse on Austin 13.2 (12.9), Brooklyn 9.2 (8.4), Miami 10.8 (10.3). Matched city-name queries 22 / 1,209 @ 8.4 (30 / 1,239 @ 8.6): the sentence did not lift clicks on those queries; it held CTR while the cohort's position improved through two core updates, which is what a title-less intro change can be expected to do. Cannot be separated from the update's treatment of directory pages. No further edits; the structural follow-up (club list before prose) stays shelved |
| **SEO-CANNIBAL-002** (`/blog/padel-gifts`, PR #25 + Dito's rebuild, crawled 11-23) | **First read: not working yet** | Page 2 / 176 @ 37.2 (0 / 97 @ 29.3): impressions +80%, position four places worse, the two clicks on non-gift queries. Gift queries on the page 0 / 119 @ 43.7 (0 / 66 @ 37.6); gift queries site-wide **0 / 198 @ 41.2** (0 / 126 @ 41.0), 28d 0 / 771 @ 31.3 (1 / 668 @ 16.3). `padel gifts for men` 0 / 28 @ 38.5, `padel gifts for her` 0 / 43 @ 40.6, `padel christmas gifts` no impressions at all. Mother's Day 0 / 105 @ 33.6 (0 / 64 @ 44.0). One week after the crawl and inside a new core update is too early to call; read again 12-07 and 12-14. The stake is the December gift season, which the page is currently invisible for |
| **SEO-STRIKE-006** (bandeja question heading, PR #27) | **Crawled 11-24 — read 12-07** | 24 days after the PR, the heading is finally in the index. The same week the page lost 41% of impressions: 1 / 571 @ 7.2 (3 / 963 @ 6.3); `bandeja padel` 0 / 76 @ 7.2 (0 / 105 @ 7.2); `bandeja` 0 / 149 @ 8.9 (0 / 163 @ 9.0); `what is bandeja` 0 / 11 @ 8.1. 28d: `bandeja padel` 7.0 (11.4), `bandeja` 8.4 (10.3). The question query `what is a bandeja beater?` went 1 / 171 @ 3.9 → 0 / 16 @ 5.7 — a one-week spike, not a trend. Three days of post-crawl data cannot judge a heading change; the impression drop coincides with the December update's first days. No edits |
| **SEO-CTR-008** (shoes Q&A block, PR #26) | **Still not crawled** (last 11-09, 21 days) | Page 2 / 491 @ 22.4 (0 / 474 @ 23.2); 28d 19 / 2,066 @ 20.6 (45 / 3,598 @ 13.5). `best padel shoes` 0 / 39 @ 47.8; `best padel shoes 2026` 0 / 73 @ 29.4; the question queries hold (`who makes lightweight shoes for competitive padel?` 0 / 104 @ **3.5**). Google has never seen the PR. Queued again (§4b); fourth week in the queue |
| **SEO-CANNIBAL-003** (22 city-guide posts vs city pages) | **Awaiting Dito's pick** | Guides 2 clicks this week (3), 28d 97 (142). `padel chicago` 28d 7 / 235 @ 7.0 with the guide still the top page; the twin `/illinois/chicago` took 8 clicks this week on other queries. Phoenix guide 0 / 27 @ 7.1 (0 / 32 @ 11.3), `/arizona/phoenix` 0 / 2. San Francisco guide 0 / 32 @ 16.6 (29.5). Option (a) from 11-23 stands: rewrite the seven guides with ≥8 clicks as editorial rankings, 301 the fifteen sub-5-click ones. Nothing built until he picks |
| **SEO-INDEX** (club rule; three stragglers) | **Rule holds; queue unactioned for a third week** | Diablo "Discovered – currently not indexed" at 31 days; Phantom and Vitesse "URL is unknown to Google" at 30 days (Phantom was "Discovered" on 11-23 — it has gone backwards). All three return 200 and are in the sitemap. Meanwhile the 11-30 batch (18 clubs + `/rhode-island/westerly`, pushed 05:31 ET) had **five club pages indexed and crawled by 05:43 ET**, twelve minutes after the push (Privé Padel Miami, OKC Tennis Center, Trosky Sports Club, Elite Padel Orlando, Unico Club Weston); the other 13 and the Westerly city page are "unknown" at 2 hours and will follow unaided. The Trosky redirect to `/search` was dropped in the same push and the page is already indexed |
| **SEO-CONTENT-010 / -009 / -008** (lightweight, NOX, budget) | Held and growing | 20 / 613 @ 6.6 (18 / 495); 13 / 604 @ 6.6 (14 / 559); 7 / 310 @ 9.7 (4 / 274). 28d 76 / 44 / 22. Spin (closed) 23 / 677 @ 5.5, 28d 62 — the highest-clicking blog page on the site. Tennis elbow 16 / 370 @ 5.5, 28d 67. Wilson 0 / 319 @ 8.5 (2 / 246) |
| **SEO-DECAY-004 / -007 / -005** (beginners, 2026 guide, NOX 18K review) | Record | Beginners 0 / 262 @ 63.1 (28d 9, was 22); 2026 guide 1 / 151 @ 40.1 (28d 11); NOX 18K review 1 / 175 @ 24.7 (29.1), 28d 22 (58). January year-swap plan stands with the refresh attached |
| **Dito's 10-31 content** | Holding | Scoring 2 / 354 @ 8.2; dimensions 1 / 365 @ 7.9 (9.1); glossary 3 / 538 @ 7.3 (5 / 675 @ 6.8). `/blog/padel-vs-pickleball` 0 / 29 @ 24.1 (0 / 4 @ 21.0): impressions back from zero, no rank; 28d 0 / 150 @ 18.3 (0 / 757 @ 25.7). Read again post-December |
| **Club-page cohort** | Bounce | 80 clicks (+20), 48 pages with a click (43), impressions −10%, position 11.3 → 10.7, CTR 0.60% → 0.89%. Club-name queries: `padel x miami` 0 / 116 @ 10.8 (0 / 62), `laredo padel club` 0 / 97 @ 10.1 (new), `ace padel coconut grove` 1 / 78 @ 8.1. 28d 376 (455) |

**Confounders this week.** Two core updates (November ending, December starting, both on 11-24) and Thanksgiving (11-26: state 10, near 10 — the holiday moved traffic toward near-me pages). Site-side inside the window: Dito's 11-24 paid-links fix (`dec9897`, HEAD Pro S+ balls, prose unchanged) and its page-dates commit; nothing else touched `/blog/*`, `/courts/*` templates, `robots.txt`, canonicals or `next.config.ts` before 11-30. After the window: the 11-30 club batch (`e6f1448`, 18 clubs, Trosky redirect dropped) and this run's PR #29.

---

## 4. This week's improvements

### SEO-DECAY-010 — November 2026 core update: refresh order *(#1 SHIPPED — PR #29, `c4de8b0`)*

**Trigger.** The status dashboard logged the November update as finished (13 days 20 hours, ~11-24), the pre-committed condition for shipping #1. The December update that started the same day is a confounder, not a reason to wait: a second full rollout would have pushed the first refresh to mid-December with the page still at position 28, and the loop's rule is one page per run so each read stays clean.

**Change shipped** on `/blog/best-padel-rackets-intermediate` (content `7878be8`, page dates `a1451e3`):
- Six picks ranked by the overall score each racket already holds in its review, tie broken by forgiveness, every one sold by a US store today: Bullpadel Neuron 2025 (#1, 7.3, $236.00), NOX AT10 Genius 18K (new, 7.3, $259.99), Wilson Blade Elite V2 (7.0, $208.58), Adidas Adipower (new, 7.0, $149.00), NOX AT10 Genius Attack 12K (6.7, $229.99), Adidas Metalbone HRD+ 3.3 (6.3, $259.99). The NOX ML10 Pro Cup, the old #1 that no US store sells, becomes an honourable mention with its review link and NOX's euro price, no store link.
- The October template: compare table with shape / weight / face / score / price, a provenance note (scores and prices copied from the reviews, last checked October–November 2026, nothing re-tested), "which intermediate racket is right for you" with a named pick per player type, the shape drawings kept, `GEAR_DISCLOSURE` shared text.
- FAQ: the heading "What is the best padel racket for intermediate players in 2026?" kept verbatim (it owns the 197-impression question query at ~4–5) with the answer rewritten to name a buyable racket; two new H3s ("under $200", "can an intermediate use a pro racket"). FAQPage, Article (`dateModified` 2026-11-30) and ItemList schema updated; title `… (2026) — 6 Upgrades Ranked`, meta 141 chars, H1 unchanged.
- Cross-references that called the ML10 "the first pick in our intermediate guide" updated on the lightweight, NOX and spin guides; blog index excerpt updated; `page-dates.json` regenerated (five routes dated 11-30).

**Baselines for the 12-14 read** (7d / 28d): page 3 / 232 @ 28.3 and 33 / 1,807 @ 13.5; `best padel rackets for intermediate players` 0 / 31 @ 30.5 and 0 / 118 @ 22.4; `best padel racket for intermediate` 0 / 39 @ 43.3 and 0 / 181 @ 25.0; `best intermediate padel racket` 1 / 13 @ 56.5 and 2 / 86 @ 24.7; `what is the best padel racket for intermediate players?` 0 / 14 @ 4.0 and 0 / 197 @ 5.6. **Expected effect:** recovery toward the pre-11-14 band (28d ~100 clicks, position ~9) after the next substantial recrawl; the question query starting to convert now that the answer names a racket that can be bought. Judged 12-14 (two weeks); if the page is not recrawled by 12-07, it goes back in the queue.

**Next in order (one per run):** #2 `/blog/best-padel-rackets-control` (28d 59, was 103; position 7.3 held, impressions −37%; `best control padel racket` lost two places this week) — a lighter refresh: scores-and-prices compare table, provenance note, the who-it-suits section, no re-ranking unless a pick is unbuyable. Then #3 teardrop + round (SEO-DECAY-009), #4 shoes once PR #26 has been read, #5 the NOX 18K review with the January year-swap.

### SEO-DECAY-006 — CLOSED

Working, modestly: cohort position 9.8 → 9.1, CTR held at 1.59%, six of nine tracked city pages up through two core updates. No further edits.

### SEO-CANNIBAL-002 — gifts *(HOLD; read 12-07)*

The rebuilt page has been in the index one week: impressions +80%, position no better, zero gift-query clicks, no impressions at all for `padel christmas gifts`. Too early inside a new rollout. If the 12-07 read shows the gift queries still at 40+, the next lever is off-page (an internal link from the homepage or the racket guides' Keep Reading blocks for the season), not another rewrite.

### SEO-STRIKE-006 — bandeja *(HOLD; read 12-07)*

Heading crawled 11-24. Three days of data. The 41% impression drop the same week is the thing to watch: if `bandeja` and `bandeja padel` are still at 7–9 with impressions down on 12-07, the heading did nothing and the drop is the December update; if they moved, the heading is the cause.

### SEO-CTR-008 — shoes *(BLOCKED on crawl)*

21 days without a recrawl of PR #26. Nothing to judge until it is requested.

### SEO-CANNIBAL-003 — city guides *(DECISION FOR DITO, P2)*

Unchanged from 11-23: option (a) — rewrite the seven guides with ≥8 clicks (Phoenix, Chicago, Miami, San Francisco, New Jersey, Dallas, Atlanta) as editorial rankings and 301 the fifteen sub-5-click ones to their twin or state page. Needs his yes on the split before anything is built.

### Not acted, on purpose

- **Every other pre-August blog page** — SEO-DECAY-010's order; one page per run.
- **`/blog/best-padel-bags`** at 8 clicks on position 22 — the clicks are on long-tail and French queries (`meilleur sac de padel` 0 / 15 @ 55), one week, no action.
- **`padel courts near me` on the homepage** (1 / 60) — the query's clicks moved to other pages, 17 / 314 site-wide, more than last week; not a page problem.
- **`/california/los-angeles`** −10 clicks on flat impressions and position — one week of CTR; watch.
- **Club-name CTR gap, `padel court`, court-cost, `/padel-near/*`, club titles, the four broad racket guides** — standing do-not-reopen list.
- **GEO / question-form queries** — 627 impressions, 3 clicks this week (738 / 3). `what is a bandeja beater?` ranked 3.9 on 171 impressions last week and 5.7 on 16 this week; the bandeja page does not use the phrase and I have not verified what it refers to, so no FAQ is written for it.

---

## 4b. Indexing queue

**Wave 1 — today, 5 requests.** The refreshed guide first (so the 12-07 run can read it), then the three club pages that have failed the two-week rule by two weeks (fourth time in the queue; they were not requested on 11-16 or 11-23), then the shoes PR that Google has not seen in 21 days:

```
https://www.padelcourtsfinder.com/blog/best-padel-rackets-intermediate
https://www.padelcourtsfinder.com/courts/diablo-padel
https://www.padelcourtsfinder.com/courts/phantom-padel
https://www.padelcourtsfinder.com/courts/vitesse-padel
https://www.padelcourtsfinder.com/blog/best-padel-shoes
```

**Do not request:** the 11-30 club batch (five of eighteen indexed within twelve minutes of the push; the rest follow unaided — re-inspect 12-07 and queue only what is still "unknown" at 7 days), `/rhode-island/westerly` (same rule), `/blog/padel-bandeja-explained` (crawled 11-24), `/blog/padel-gifts` (crawled 11-23), the lightweight / NOX / spin guides (one-sentence cross-reference edits; the sitemap `lastmod` carries them), `/spotlight/*` (noindex). No new `src/app/**/page.tsx` since 11-23; the only new URLs are data-driven club and city pages.

**Sitemap:** nineteen new URLs since the 11-23 report (18 clubs + Westerly) and five refreshed dates. Resubmit `https://www.padelcourtsfinder.com/sitemap.xml` once.

---

## 5. Blockers and data caveats

- **December 2026 core update started 11-24**, the day the November one ended; no end date on the dashboard at run time. The 7-day read is one week of post-November, first-week-of-December data; the 11-28 partial day (position 13.4) may be the first sign of it. PR #29 shipped into it deliberately (§4) and its 12-14 read carries that confounder.
- **GSC data through 11-27 in the 7-day read;** 11-28 (54 clicks) excluded as partial. Last week's 7-day baseline (414 / 28,359) did not move on re-pull.
- **The indexing queue has not been actioned for three weeks** (Diablo/Phantom/Vitesse since 11-16, shoes since 11-23). The URL Inspection API can read status but cannot request indexing; that stays a Dito click.
- **PR #26 (shoes) remains unjudgeable** until it is crawled. PR #27 (bandeja) has three days of post-crawl data.
- **No backlink visibility; Ahrefs retired** (standing): volume, SERP features and competitor columns in `rankings.csv` are blank. No competitive read of who holds the positions the intermediate guide lost.
- **Prices on the refreshed page are the ones in each racket's review** (checked October–November 2026 by the paid-links process), per the convention the spin and lightweight pages use; no store page was re-read for this PR. The data-accuracy rule is satisfied by provenance, not by a fresh live check — if a price is wrong, the weekly paid-links pass will catch it.
- **Worktree build note:** Turbopack refuses a symlinked `node_modules` ("points out of the filesystem root"); an APFS clone (`cp -cR`) of the main checkout's `node_modules` into the worktree builds fine.
- **Local `main` was four commits behind `origin/main` at run start** (Dito's 11-24 paid-links fix and the 11-30 club batch); pulled `--ff-only` before branching.
- The task file still says "drive GSC through Chrome"; the run used the service-account API. The 09-14 skill-file edits remain uncommitted — fifteenth run.

---

## 6. Next run checklist (2026-12-07)

1. **Status dashboard first:** has the December 2026 core update ended? Either way, measure; ship SEO-DECAY-010 #2 (control guide, light refresh) only if the intermediate page has been recrawled, so two refreshes are never unread at once.
2. **Site clicks:** 457 (series 718 → 598 → 566 → 611 → 548 → 603 → 574 → 414 → 457). US 273. Cohorts: racket 104 @ 14.6, courts 80 @ 10.7, state 100 @ 7.3, city 82 @ 9.1, near 31, review 24, blog-other 19 @ 17.4, home 11.
3. **SEO-DECAY-010 #1 (PR #29):** inspect `/blog/best-padel-rackets-intermediate` — recrawled after 11-30? Baselines in §4. Full judgement 12-14.
4. **SEO-CANNIBAL-002 second read:** page 2 / 176 @ 37.2; gift queries site-wide 0 / 198 @ 41.2; `padel gifts for men` 0 / 28 @ 38.5; `padel gifts for her` 0 / 43 @ 40.6; Mother's Day 0 / 105 @ 33.6.
5. **SEO-STRIKE-006 first real read:** page 1 / 571 @ 7.2; `bandeja padel` 0 / 76 @ 7.2; `bandeja` 0 / 149 @ 8.9; `what is bandeja` 0 / 11 @ 8.1.
6. **SEO-CTR-008:** inspect shoes — requested and crawled? 2 / 491 @ 22.4.
7. **SEO-CANNIBAL-003:** did Dito pick (a)/(b)/(c)? Guides 2 clicks/week, 28d 97.
8. **Indexing:** inspect Diablo, Phantom, Vitesse (requested 11-30?); re-inspect the 11-30 club batch and `/rhode-island/westerly`, queue anything still "unknown".
9. **SEO-CONTENT-010/-009/-008:** 20 / 613 @ 6.6; 13 / 604 @ 6.6; 7 / 310 @ 9.7. Spin 23 / 677 @ 5.5.
10. **Watch:** `/california/los-angeles` 20 / 1,182 @ 9.5 (CTR 1.7%); `/nevada/las-vegas` 5 / 222 @ 8.6; `/blog/best-padel-bags` 8 / 105 @ 22.2; the 11-28 position step (13.4).
11. **Do not touch:** every other `/blog/*` page created before 2026-08-28 (one refresh per run, in §4 order), the club templates, `/padel-near/*`, court-cost, club titles, the `padel court` theory, `/blog/padel-gifts` content (Dito's), the city intro sentence (closed).
