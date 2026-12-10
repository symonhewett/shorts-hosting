# Optimizer changelog
Format: date | change | hypothesis | metric | baseline

## 2026-12-10
- PROPOSED, NOT APPLIED (update_trigger refused: scheduled-task changes need live user approval): Shorts task, drop the ' #shorts' title suffix, use plain keyword-first titles (20-45 chars), put #shorts first among description hashtags. Hypothesis: suffix wastes title space and may not help; own data: 6 '#shorts' titles got 2-11 views at ~5 h vs plain-title explainers 75 and 537 at similar age (confounded, n small); external study (overseeros, 17k Shorts) shows no consistent within-channel effect. Metric: views at 24 h and 72 h of plain-title Shorts vs baseline median ~6 views at 5 h (n=6). Revert if no better after 72 h.
- APPLIED: requests.md, added 5 topic ideas (ABS, limited-slip diff, snow tires vs all-season, traction/stability control, what if no differential). Hypothesis: broad system explainers and seasonal/what-if hooks outperform builds. Metric: views at 24 h of resulting videos vs channel explainer median (~456 at ~6 h so far).
- No video metadata edits: all videos under 48 h old.
- Baselines at 11:40 UTC: 13 videos, 1,6xx lifetime views; Engine Layouts 716, Manual Trans 537, BMW 335i 171, GTI 81, Auto Trans 75; others 2-11. Analytics rows (retention, traffic) still empty. Speko balance $4.79.
