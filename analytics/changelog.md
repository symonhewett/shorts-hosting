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
