# Optimizer changelog
Format: date | change | hypothesis | metric | baseline

## 2026-12-10
- PROPOSED, NOT APPLIED (update_trigger refused: scheduled-task changes need live user approval): Shorts task, drop the ' #shorts' title suffix, use plain keyword-first titles (20-45 chars), put #shorts first among description hashtags. Hypothesis: suffix wastes title space and may not help; own data: 6 '#shorts' titles got 2-11 views at ~5 h vs plain-title explainers 75 and 537 at similar age (confounded, n small); external study (overseeros, 17k Shorts) shows no consistent within-channel effect. Metric: views at 24 h and 72 h of plain-title Shorts vs baseline median ~6 views at 5 h (n=6). Revert if no better after 72 h.
- APPLIED: requests.md, added 5 topic ideas (ABS, limited-slip diff, snow tires vs all-season, traction/stability control, what if no differential). Hypothesis: broad system explainers and seasonal/what-if hooks outperform builds. Metric: views at 24 h of resulting videos vs channel explainer median (~456 at ~6 h so far).
- No video metadata edits: all videos under 48 h old.
- Baselines at 11:40 UTC: 13 videos, 1,6xx lifetime views; Engine Layouts 716, Manual Trans 537, BMW 335i 171, GTI 81, Auto Trans 75; others 2-11. Analytics rows (retention, traffic) still empty. Speko balance $4.79.

## 2026-12-11
- PROPOSED, NOT APPLIED (update_trigger refused, needs live approval): P-20261211-1 (Shorts upload-cap pre-flight), P-20261211-2 (long-form upload-cap pre-flight), P-20261211-3 (drop ' #shorts' suffix; re-filed since the Dec 10 proposal was never saved). Hypothesis: avoid wasted renders/credit; plain titles. Metric: refused-after-render count; 24/72 h views by title style. Baseline: 1 refused long-form, balance $4.38.
- APPLIED: Windsor update_video_details, titles only: Audi S3 (WqLqLvUx8bQ) 'Audi S3 Giant Killer' -> 'Audi S3 Giant Killer Build: Mods, Costs and Power'; WRX STI (3DjUkjJ2Wn4) -> 'Subaru WRX STI Giant Killer Build: Mods, Costs and Power'. Hypothesis: keyword titles raise search/suggested discovery. Metric: views change over next 72 h. Baseline: 9 and 11 views at ~54 h.
- OBSERVED CAP: YouTube refused an upload at 04:10Z Dec 11 ('exceeded the number of videos they may upload') after 10 successful uploads in the prior 24 h (burst of 6 within 90 min on Dec 10 05:00-06:31Z, caused by earlier Windsor 1-a-day refusals). Channel is unverified. Steady 7/day should fit under about 10/24 h; avoid bursts. No upload since 01:31Z; the 05:23Z Short made no upload.
- No cadence change: quality rule (14 days of data) and the cap is not hit at a steady 7/day.
- Baselines 11:40Z: 17 videos, ~2,560 views; Shorts feed 116 of 123 views in 7 d (94%); Speko $4.38 (about 2-3 days left).

## 2026-12-12
- APPLIED: Windsor update_video_details, titles only, dropping the ' #shorts' suffix on 3 weak Shorts older than 48 h: Supercharger (VV2rTQoOto0, 12 views) -> 'How a Supercharger Works: Why It Eats Engine Power'; Horsepower (t0OSCVlDC4M, 13 views) -> 'Horsepower vs Handling: What Really Makes a Car Fast'; 3 Mods (4afcBmBaQ88, 24 views) -> '3 Car Mods That Waste Your Money'. Hypothesis: plain keyword titles lift views (same-video before/after, tests the pending P-20261211-3 idea without confounding by topic). Metric: views gained in the 72 h after the change vs the 48 h before. Baseline at ~54 h old: 12, 13, 24 views.
- APPLIED: requests.md: variety directive line (last 5 Shorts were all ice/grip/safety: LSD, snow tires, traction control, no-diff, CO) plus 3 topics (sleeper Top 5 long-form, clutch, overheating). Hypothesis: breaking the topic cluster avoids sameness and tests listicle long-form. Metric: views at 24 h of the next 5 Shorts vs the ice cluster median (~55 at 6-20 h).
- REVIEW of Dec 11 retitles (Audi S3 9->11, WRX 11->11 views over ~24 h): no measurable effect yet, keep, re-check at 72 h.
- QUALITY CHECK (g2): not enough age-matched data (latest 10 uploads are 6-38 h old; prior 10 contain two hits, 1,277 and 691). No evidence of dilution; no slot removed, no cadence change. Long-forms (6 min) trail: Flat-Six 94 at 38 h, Hybrid 13 at 14 h, Cylinders 2 at 8 h; re-judge at 72 h.
- NO CHANGE possible via update_trigger: not attempted again; 3 proposals (P-20261211-1/-2/-3) are still PENDING owner approval.
- Credit: Speko $4.02 on Dec 12 (4.79 on Dec 10, 4.38 on Dec 11): about $0.4/day real spend, so roughly 10 days left, far better than the watchdog's $1.5-2/day estimate.

## 2026-12-13
- REVIEW of Dec 12 retitles (#shorts dropped): Supercharger 12->12, Horsepower 13->13, 3 Mods 24->25 views after ~24 h; Dec 11 Audi S3 9->12, WRX 11->11 after ~72 h. Verdict: retitling old Shorts moves nothing (views arrive in the first 24 h in the Shorts feed), so no more retitles this run; saves 50 quota units each. Title style stays an open question for NEW uploads (P-20261211-3 still pending).
- APPLIED: requests.md reordered: a PRIORITY directive plus 5 broad evergreen 'X Explained' topics (disc brakes, suspension, 4-stroke engine, power steering, turbo vs supercharger) put at the top of the open queue, because tasks take the oldest open item and the oldest were niche news items. Hypothesis: broad universal explainers keep producing breakouts (Engine 1,292, Manual 693, Clutch 332, LSD 141, No-Diff 128) while news-driven niche Shorts get 3-16 views (Battery 3, Driving Slower 7, Overheats 16 at 12-18 h). Metric: median 24 h views of the next 6 Shorts vs ~35 baseline.
- QUALITY CHECK (g2): last 6 Shorts vary in topic (clutch, overheats, battery, slower, airbag, CO), no sameness. 48 h age-matched comparison still not possible (only 2 days of volume). No slot removed. Long-forms trail: Flat-Six 172, Cylinders 41, Hybrid 30, Check Engine 7 (14 h), 5 Mods 2 (8 h); re-judge at 72 h, candidate to cut the 18:47 slot if the median stays under ~30.
- Uploads: 7/7 per day for Dec 12 (5 Shorts, 2 long) and Dec 13 so far; no refused uploads since Dec 11 04:10Z. Thumbnails still refused (unverified channel).
- Sunday outside research: one search on Shorts algorithm returned only marketing blogs (vidIQ, dev.to, etc.); no independent evidence, nothing adopted.
- Baselines 11:45Z: 31 videos, ~3,970 views; Speko $3.71 (about $0.35/day real spend, roughly 10 days).
- Proposals P-20261211-1/-2/-3 still PENDING; none added (no new refused change this run; update_trigger not attempted since three consecutive refusals).

## 2026-12-14
- PROPOSED, NOT APPLIED (update_trigger refused again, needs live approval): P-20261214-1 (long-form cadence 2/day -> 1/day, keep 18:47 PT), P-20261214-2 (long-form: stop attempting thumbnails). Hypothesis: long-forms are the weakest, costliest slot; thumbnails never accepted. Metric: long-form median 72 h views (baseline ~35); thumbnail failures (baseline 7). P-20261211-1/-2/-3 still PENDING.
- No other change: requests.md queue already has 42 open items (no topics added); no retitles (retitling moved nothing on Dec 12-13); Monday so no outside research.
- Evidence 11:40Z: 38 videos, 4,692 views at snapshot; uploads 7/7 in last 24 h (5 Shorts, 2 long), no refused uploads since Dec 11 04:10Z. Speko $3.31 (flat vs 08:53Z, about $0.36/day, ~9 days).
- QUALITY CHECK (g2): latest Shorts (last 12 h): Differential 9, Turbo vs Supercharger 29, Power Steering 4, Suspension 14, Disc Brakes 83 vs earlier hits (Airbag 444, Clutch 435). Generic 'X Explained' follow-ups after hits are not repeating the hit level (still <24 h old, judge at 24 h). Topic variety fine (diff, turbo, steering, suspension, brakes); but five drivetrain/mechanical 'X Explained #shorts' in a row share one layout/title pattern. Idea to test next: curiosity 'Can X ...?'/'What if' danger hooks (Airbag 444, CO 98, No-Diff 144) vs plain 'X Explained' (median ~14 for the last 4), one variable at a time.
- Thumbnails: 7 refusals (channel not verified); owner action: verify the channel at youtube.com/verify.

## 2026-12-15
- APPLIED: requests.md HOOK TEST DIRECTIVE (alternate 3 question/danger-hook Shorts with 3 plain 'X Explained' Shorts; hold supercar-matchup Shorts until judged). Hypothesis: question/danger hooks beat plain 'X Explained' for a small channel (own data plus competitor notes). Metric: median views at 24 h and 72 h, question-hook vs plain, 5+ each. Baseline: last 6 plain Explained Shorts median ~13 at 11-40 h (5, 7, 13, 21, 38, 82); question/danger earlier: 550, 464, 98, 145.
- NOT ATTEMPTED: update_trigger (refused with 'needs the user's approval' on Dec 10, 11, 14; five proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2). No new proposals filed (no duplicates).
- QUALITY CHECK (g2): latest 10 uploads (Dec 14 03:51Z on) have a median ~13 views at 7-35 h vs ~38 for the 10 before (two hits 550, 464); not age-matched (most are under 24 h), but the trend is down. Weakest slot is long-form (BMW Wagon vs McLaren 1 view at 7 h, EV 13, Turbo 5): P-20261214-1 (1 long-form a day) would apply this; needs owner approval. Sameness: last two Shorts were both supercar matchups with a dramatized spec format (46 and 19 views); directive holds further ones.
- Uploads: 7 in the last 24 h versus 7 planned; no refused uploads since Dec 11 04:10Z; 7 thumbnail refusals (channel unverified). No retitles (they moved nothing on Dec 12-13).
- Speko $2.81 (was $3.31 on Dec 14, about $0.5/day): long-form stops under $1.50 in about 2.5 days, Shorts under $1.00 in about 3.5 days. Top-up needed by Dec 17.

- 2026-12-15 16:42Z analytics snapshot #22: 46 videos, 5,421 views (+198 in 6 h); Mustang GT vs 488 Short +84 (take-off candidate, "Can ...?" title).

## 2026-12-16
- PROPOSED, NOT APPLIED (auto mode denied update_trigger): P-20261216-1, Shorts cron 5 -> 4 a day (drop 15:23 PT). No other scheduled-task change attempted this run.
- APPLIED: requests.md: lifted the Dec 15 hold on matchup Shorts, limited to cheap-underdog vs dream car with both prices in a 'Can ...?' title; retired the Dec 12 variety directive (done). Hypothesis: the recipe behind the two newest hits lifts views. Metric: 24 h views of the next 3 such Shorts vs Shorts 24 h median 28. Baseline: GTI-GT3 360 (6 h), Mustang-488 222 (24 h); supercar-vs-supercar 46 (24 h) and 1 (12 h).
- HOOK TEST (Dec 15) still open: under 5 per variant.
- REVIEW: Dec 12 topic additions and variety line: clusters did vary; keep. Retitles Dec 11-12: no effect, no more retitles.
- QUALITY CHECK (g2): 48 h median 30 vs 42 (mean 47 vs 138, two hits in the earlier group); 24 h median 18.5 vs 14.5. Mixed. Last 6 Shorts not three-in-a-row alike.
- Uploads: 7 of 7 in the last 24 h, no refused uploads; thumbnails refused (unverified channel). Speko $2.42 (about $0.4-0.5/day): long-form stops under $1.50 in about 2 days.
- To watch: comment replies posted nothing at 03:18/05:18/07:18Z while 3 comments arrived 02:36-07:00Z (one is an app promo); re-check after the 15:18Z run.

## 2026-12-17
- REVIEW / REVERTED: Dec 13 'plain X Explained first' pick order in requests.md retired (its Shorts got 11-95 views at 24 h: disc brakes 95, turbo vs SC 72, suspension 23, power steering 11; median ~23 vs ~35 baseline).
- APPLIED: requests.md PICK ORDER line: time-limited 'Can ...?' items before older evergreen ones. Hypothesis: timely danger questions beat evergreen explainers and stop expiring unused. Metric: 24 h views of those Shorts vs Shorts 24 h median (~19 for the latest 10 uploads); expired-unused items.
- APPLIED: requests.md one long-form topic on a proven Short subject (brake fade). Hypothesis: long-forms built on a proven 'Can' topic beat the long-form 24 h median (~9). Metric: views at 72 h vs baseline median ~17.
- UPDATED pending text only (still PENDING): P-20261211-3 FIND text now matches the live Shorts prompt; note added to P-20261216-1 (suggest reject). No update_trigger attempted, no new proposals.
- QUALITY CHECK (g2): 48 h median 31.5 (mean 76) latest 10 vs 18 (mean 83) before; 24 h median 19 vs 15. Not falling. Last 6 Shorts not three-in-a-row alike.
- Uploads 7/7 in the last 24 h, none refused; 16 thumbnail refusals in Windsor history (channel unverified).
- Speko $2.06, about $0.41/day (long-form ~$0.16, Short ~$0.02): long-form stops under $1.50 around Dec 19, Shorts under $1.00 around Dec 23 without a top-up.

## 2026-12-18
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals PENDING). Updated P-20261216-1 note only: 15:23 PT and 10:23 PT slots now clearly weakest (3-10 views at 11-18 h vs 31-147 for the 17:23/21:23 PT slots). Metric if applied: 48 h median of latest 10 vs previous 10 (31.5 vs 18 on Dec 17).
- QUALITY CHECK (g2): last 6 Shorts vary (hydroplaning, GT3 build, tire sidewall, shaving, GTI wagon, BMW mods); no three-in-a-row sameness. Cheap-vs-dream 'Can a $X Y Catch a $Z W?' format is erratic: GTI-GT3 394, Mustang-Lambo 3, Boxster-GT3 4 -> keep the Dec 16 'cheap underdog' lift limited, judge after 5.
- Uploads: 6 successful in the 24 h before this run (plan 7); no refused uploads; 17 thumbnail refusals (channel unverified). 12:47 PT Dec 17 long-form slot missing (watchdog).
- Speko $1.71: long-form (stops under $1.50) likely stops after the next run or two; Shorts stop under $1.00 around Dec 22. Owner top-up needed.
- Next idea to test: Shorts only in 00-05 UTC / 12-17 UTC windows; '$ on an old <car>: which mods' as a third data point.

## 2026-12-20
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING, none new). Nothing to optimize while the system is not producing.
- OUTAGE: no upload since 2026-12-19 00:06Z (about 36 h, about 10 planned uploads missed). Every task last_run since 12-20 02:51Z (long-form, replies, snapshots, trend scout, watchdog, 3D practice) is FAILED with ROUTINE_RUN_FAILURE_REASON_USAGE_LIMIT_REACHED (the Claude plan usage limit, not an upload cap; no failed upload_video in Windsor history). Owner action: check plan usage/limits or raise them.
- Speko $1.50 (was $1.71 on Dec 18): long-form needs 1.50 or more, Shorts stop under $1.00. Top-up needed.
- Evidence: 69 videos, 7,562 views (Dec 18 snapshot 7,206). Latest Shorts: Spare Tire 60 (about 30 h), Fuel Light 130, BMW Wagon 4 Mods 112; weak slots again 18-23 UTC (Boxster vs BMW 5). Long-forms stay near 1-4 views at under 24 h.
- Idea to test next: when runs resume, cut long-form to one a day (P-20261214-1) and drop the 15:23 PT Short slot (P-20261216-1) to concentrate spend on 00-05 UTC slots.

## 2026-12-21
- APPLIED: requests.md PICK ORDER now puts consequence/cost-hook items first (rotate tires, Stage 2 cost, check-engine-light month, flooded road, gas+brake). Hypothesis: consequence/cost hooks keep out-performing How/Why openers. Metric: 24 h views of the next 5 such Shorts vs Shorts 24 h median (28.5). Baseline: Oil 327 (9 h), Stage 1 332, GT3 Short 143 (11 h); How/Why openers median 36-39.
- NO LIVE TASK CHANGE: update_trigger not attempted (refused every time since Dec 10; 6 proposals PENDING, none new this run).
- QUALITY CHECK (g2): Shorts >36 h old: latest 10 median 80.5 vs previous 10 median 47: not falling. Last 6 Shorts vary in topic/hook (oil, GT3, heater, stage 1, spare tire, GTI-Boxster); no sameness.
- Uploads: 5 in the 24 h to 11:00Z (05:46, 02:02, 23:45, 18:41, 15:50Z) vs 5 Shorts + 0 long-form planned-and-possible; long-form slots skipped (Speko under $1.50). Windsor action history: no failed upload_video; only thumbnail refusals (channel unverified). Usage-limit outage of Dec 20 is over (uploads resumed 15:50Z).
- Speko $1.42 (floor: long-form 1.50 blocked, Shorts stop under 1.00): about 0.4 left for Shorts, roughly 15-20 Shorts. TOP-UP NEEDED.
- Idea to test next: drop the 18:xx UTC (10:23 PT) slot (heater 22, Boxster-BMW 6) in favour of the 00-05 UTC window, if P-20261216-1 gets approved.

## 2026-12-22
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING, none new, no duplicates). requests.md already holds 102 open topics, so none added. No retitles (earlier retitles moved nothing; no clearly weak video older than 48 h that a title would fix).
- QUALITY CHECK (g2): Shorts older than 36 h: latest 10 median 95.5 views vs previous 10 median 64: rising, not falling. Last 6 Shorts vary (flooded road, Ferrari-GTI build, tire rotation, Stage 2 cost, check engine light, GTI-Boxster); no three-in-a-row sameness.
- Evidence: the Oil Short (776) is a single outlier. The next consequence-hook Shorts are weak so far (Rotate Tires 4 at 12 h, Stage 2 5 at 17 h, Flooded Road 3 at 10 h, Ferrari-GTI build 5 at 10 h; all published 18-05 UTC). Check engine light 14 at 20 h. The consequence-hook PICK ORDER (Dec 21) is not confirmed; judge it at 24 h and 72 h.
- Uploads: 5 Shorts in the last 24 h (15:43, 18:51, 23:42, 01:45, 05:47Z), 0 long-form (Speko under the $1.50 floor, last long-form 2026-12-18 21:42Z). No failed upload_video since 2026-12-11 04:10Z; 18 thumbnail refusals (channel unverified).
- Speko: tool not connected in this run; the watchdog read $1.34 at 08:53Z (long-form blocked under $1.50; Shorts stop under $1.00, about 3 days at ~$0.12/day). Top-up needed.
- Idea to test next: compare 12-17 UTC vs 00-05 UTC publish windows for the same hook type once the Rotate Tires, Flooded Road and Stage 2 Shorts reach 72 h; if both stay under 10, retire the consequence-hook PICK ORDER.
- 2026-12-23 16:42Z analytics snapshot #47: 84 videos, 9,999 views; best mover A-or-B BMW Wagon vs Mustang Short +72 in 6 h.
- 2026-12-24 10:42Z analytics snapshot #49: 87 videos, 10,494 views; best mover A-or-B BMW Wagon vs Mustang Short +81 in 12 h; Engine Throws a Rod Short taking off (149 at 19 h).

## 2026-12-24
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING, none new, no duplicates). requests.md already holds 100+ open topics, none added. No retitles (earlier retitles moved nothing).
- BLOCKER: Speko balance $1.20 (auto top-up off). Long-form is blocked (floor $1.50; no long-form since 2026-12-18 21:42Z, 12 planned slots missed in 6 days). Shorts stop under $1.00, so about 1-2 more Shorts. Last two Shorts slots (05:23Z and earlier) ran 30-40 s without an upload. Top-up needed; all other tuning is moot until then.
- QUALITY CHECK (g2): per insights 10:42Z: latest 10 Shorts median 80-95 views vs previous 10 median 47-64: rising, not falling. Variety fine.
- Uploads (Windsor action history): Dec 23 = 4, Dec 24 (to 10:00Z) = 1 vs 5 Shorts + 0 long planned-and-possible. No failed upload_video since 2026-12-11 04:10Z (cap about 10 per rolling 24 h); 18 thumbnail refusals (channel unverified, owner must verify at youtube.com/verify).
- Idea to test next: once credit is topped up, cut long-form to 1 a day (P-20261214-1) and drop the weakest Short slot (P-20261216-1); judge consequence/A-or-B hooks at 72 h.

## 2026-12-26
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING, none new, no duplicates). requests.md holds 141 open topics, none added. No retitles (earlier retitles moved nothing).
- BLOCKER: Speko balance $1.09 (auto top-up off), $0.09 above the $1.00 Shorts floor. Long-form blocked since Dec 18 (floor $1.50). Last upload 2026-12-26 01:42Z; the 05:23Z Shorts slot ran about 30 s with no upload. Top-up needed; tuning is moot until then.
- Evidence: 95 videos, 11.5k views. Shorts 23:3x-23:4x UTC (15:23 PT slot) again weakest: Golf GTI vs Accord 3, Warped Rotors 31, Premium Gas 6, Gas+Brake 3. 18:4x UTC slot 50-84. Best recent start: Warm-Up myth Short 119 at 9 h. Uploads in the last 24 h: 3 Shorts (15:36, 23:41, 01:42Z), 0 long-form. No failed upload_video since 2026-12-11; 16 thumbnail refusals (channel unverified).
- QUALITY CHECK (g2): last 10 Shorts median above previous 10 (not falling); last 6 vary in topic and hook.
- Idea to test next: if P-20261216-1 is approved, drop the 15:23 PT slot; judge consequence/myth hooks ("Do You Really Need...?", "What Happens If...") at 24 h.

## 2026-12-27
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new, no duplicates). requests.md holds 152 open topics, none added. No retitles (earlier retitles moved nothing).
- BLOCKER: Speko balance $1.05 (auto top-up off), $0.05 above the Shorts floor ($1.00); long-form blocked since Dec 18 (floor $1.50). Last upload 2026-12-26 23:45Z; no upload_video failures in Windsor history (0 failed of 77), so the gap is the credit gate, not a YouTube cap. 15 thumbnail refusals (channel unverified).
- Evidence (insights 10:42Z): 98 videos, 12.1k views (+313 in 24 h), subs 20. Older Shorts still earn (Warm-Up myth 198, Cold Air Intake 86 at 19 h). Latest 10 Shorts median above previous 10 (rising, not falling); last 6 vary.
- Idea to test next: after top-up, drop the 15:23 PT Short slot and cut long-form to 1/day (P-20261216-1, P-20261214-1); judge myth/consequence hooks at 24 h and 72 h.

## 2026-12-28
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new). requests.md already holds 150+ open topics, none added. No retitles.
- BLOCKER: Speko balance $1.02 (auto top-up off), $0.02 above the Shorts floor; long-form blocked since Dec 18 (floor $1.50). Last upload 2026-12-27 18:40Z; no new video in 16+ h. Top-up needed; tuning is moot until then.
- Evidence (insights 10:42Z): 100 videos, 12.7k views, subs 20. Pothole "What Happens" Short 247 at 19 h (4th What-Happens take-off); 15:23 PT slot again weakest. Latest 10 Shorts above previous 10; variety fine.
- Idea to test next: after top-up, apply P-20261216-1 (drop 15:23 PT) and P-20261214-1 (1 long-form/day); lean on "What Happens If..." everyday-consequence hooks.

## 2026-12-29
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new). requests.md already holds 230+ lines, none added. No retitles.
- BLOCKER: Speko balance $0.9978, now UNDER the $1.00 Shorts floor (long-form floor $1.50, blocked since Dec 18); auto top-up off. Shorts and long-form runs exit at the credit gate, no uploads since 2026-12-28 18:53Z. No failed upload_video in Windsor history (the cause is credit, not a YouTube cap). Top-up needed; all other tuning is moot until then.
- Evidence (insights 10:42Z): 102 videos, 13.1k views (+322 in 24 h), subs 20 (1 gained since Dec 18). Shorts feed 72% of views. Pothole What-Happens Short 453 at 43 h is the best of the last 10 days.
- QUALITY CHECK (g2): latest 10 Shorts median 166 vs previous 10 median 59: rising, not falling; last 6 vary.
- Idea to test next: after top-up, apply P-20261216-1 and P-20261214-1, and close Shorts with a line pointing to the matching Explained video (only subscriber source).

## 2026-12-30
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new). requests.md holds 180+ open lines, none added. No retitles.
- BLOCKER: Speko balance $0.9978 (auto top-up off), under the $1.00 Shorts floor and $1.50 long-form floor. No uploads since 2026-12-28 18:53Z (about 40 h). Cause is credit, not a YouTube cap. Top-up needed; tuning is moot until then.
- Evidence (insights 10:42Z): 102 videos, 13.3k views (+139 in 24 h), subs 20, Shorts feed 72% of views.
- Idea to test next: after top-up, apply P-20261216-1 and P-20261214-1; close Shorts with a pointer to the matching Explained video.

## 2027-01-01
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new). requests.md not extended (queue already large). No retitles.
- BLOCKER: Speko balance $0.9978 (auto top-up off), under the $1.00 Shorts floor and $1.50 long-form floor. No uploads since 2026-12-28 18:53Z (about 4.7 days, about 23 Shorts and 9 long-form slots missed). Cause is credit, not a YouTube cap. Top-up (from $5) needed; tuning is moot until then.
- Evidence (insights 10:42Z): 102 videos, 13.4k views, subs 20, daily channel views down from 637 (Dec 24) to ~149 (Dec 29) with no new uploads. Shorts feed 71% of views, search 20%.
- Idea to test next: after top-up, apply P-20261216-1 and P-20261214-1; close Shorts with a pointer to the matching Explained video.

## 2027-01-02
- NO LIVE CHANGE. update_trigger not attempted (refused every time since Dec 10; 6 proposals still PENDING: P-20261211-1/-2/-3, P-20261214-1/-2, P-20261216-1; none new). requests.md not extended (queue already large). No retitles.
- BLOCKER: Speko balance $0.9978 (auto top-up off), under the $1.00 Shorts and $1.50 long-form floors. No uploads since 2026-12-28 18:53Z (about 5 days). Cause is credit, not a YouTube cap. Top-up (from $5) needed; tuning is moot until then.
- Evidence (insights 10:42Z): 102 videos, 13.4k views (+32 in 24 h), subs 20, Shorts feed 70.5%, search 19.9%. Views decaying with no new uploads.
- Idea to test next: after top-up, apply P-20261216-1 and P-20261214-1; close Shorts with a pointer to the matching Explained video.
