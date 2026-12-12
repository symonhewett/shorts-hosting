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
