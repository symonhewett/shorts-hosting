# Pending proposals (owner approval needed)

## P-20261211-1 | PENDING | Car Shorts: make and upload 1 Short (5 a day) (trig_01Y7VekFHQDefobVs1gTJmPV)
- Date: 2026-12-11
- Why it could not be applied: update_trigger refused: "a call that creates, changes or deletes a scheduled task needs the user's approval".
- Change type: edit prompt
- EXACT change:
  - FIND: `0a. VIEWER REQUESTS FIRST.`
  - REPLACE WITH: `0. UPLOAD-CAP PRE-FLIGHT (before any rendering or voice spend): read Windsor get_action_history (connector youtube). Count upload_video actions with succeeded true in the last 24 hours. If the count is 9 or more, or the newest upload_video failed with 'exceeded the number of videos' or 'daily upload limit' less than 6 hours ago, do NOT make a video: report 'skipped: upload cap' and stop (no Speko spend). Observed cap: about 10 uploads per rolling 24 h (refused at 04:10Z Dec 11 after 10 in the previous 24 h).\n0a. VIEWER REQUESTS FIRST.`
- Hypothesis: skipping when the cap is already reached saves Speko credit and run time (a whole long-form was rendered and then refused on Dec 11).
- Metric: zero videos rendered and then refused; Speko spend per published video.
- Baseline: 1 long-form fully made and refused 2026-12-11 04:10Z; Speko balance $4.79 -> $4.38.

## P-20261211-2 | PENDING | Car Long-form: make and upload 1 video (trig_01FJNmEXwyaYXbZP7Jb1Kiib)
- Date: 2026-12-11
- Why it could not be applied: update_trigger refused (needs live user approval).
- Change type: edit prompt
- EXACT change:
  - FIND: `0. Pick the topic. Attach GitHub repo`
  - REPLACE WITH: `0. UPLOAD-CAP PRE-FLIGHT (before research, rendering or voice spend): read Windsor get_action_history (connector youtube). Count upload_video actions with succeeded true in the last 24 hours. If the count is 8 or more, or the newest upload_video failed with 'exceeded the number of videos' or 'daily upload limit' less than 6 hours ago, do NOT make a video: report 'skipped: upload cap' and stop. Observed cap: about 10 uploads per rolling 24 h.\n0. Pick the topic. Attach GitHub repo`
- Hypothesis: avoids an ~80 minute render and voice spend that ends in a refused upload.
- Metric: zero long-forms refused after render.
- Baseline: 18:47 PT long-form of Dec 10 refused (HTTP 400 exceeded number of videos), about $0.4 voice spent.

## P-20261211-3 | PENDING | Car Shorts: make and upload 1 Short (5 a day) (trig_01Y7VekFHQDefobVs1gTJmPV)
- Date: 2026-12-11
- Why it could not be applied: update_trigger refused (needs live user approval). Re-files the Dec 10 proposal, which was never saved to this file.
- Change type: edit prompt (two small edits)
- EXACT change:
  - FIND: `teases a twist ('Why X ...', 'What if ...', 'Can X ...?', 'Stop doing Y', 'N mods that ...', 'A vs B: which wins?') ending in ' #shorts', and 2-3 topical hashtags in the description`
  - REPLACE WITH: `teases a twist ('Why X ...', 'What if ...', 'Can X ...?', 'Stop doing Y', 'N mods that ...', 'A vs B: which wins?'), plain and keyword-first, 20-45 characters, with NO ' #shorts' suffix, and 2-3 topical hashtags in the description with #shorts first`
  - FIND: `a title ending in ' #shorts' (max 100 chars)`
  - REPLACE WITH: `a plain keyword-first title without a ' #shorts' suffix (max 100 chars)`
- Hypothesis: the suffix wastes title space and is not needed for Shorts classification.
- Metric: views at 24 h and 72 h of plain-title Shorts vs #shorts-title Shorts.
- Baseline (Dec 11, ~24-30 h old): no #shorts n=8 median 95 views vs #shorts n=9 median 18 (confounded with upload order and topic).

## P-20261214-1 | PENDING | Car Long-form: make and upload 1 video (trig_01FJNmEXwyaYXbZP7Jb1Kiib)
- Date: 2026-12-14
- Why it could not be applied: update_trigger refused: "a call that creates, changes or deletes a scheduled task needs the user's approval".
- Change type: cadence (quality over volume, g2: drop the weakest slot)
- EXACT change: old cron `CRON_TZ=America/Los_Angeles 47 12,18 * * *` -> new cron `CRON_TZ=America/Los_Angeles 47 18 * * *` (keep the 18:47 PT slot, which publishes about 03:50Z, inside the better 00-05 UTC window). Also update the Shorts-side text 'plus 2 long-form videos' only if the owner wants consistency; not required.
- Hypothesis: long-forms trail Shorts per video and cost 10-20x more voice credit plus about 80 min of render; one stronger long-form a day gives more research/animation time per video and frees about $0.4/day.
- Metric: median views at 72 h of long-forms vs the current median (~35); Speko burn per day; Shorts views unaffected.
- Baseline (72 h-ish): Flat-Six 189, Cylinders 65, Hybrid 35, Check Engine 10, 5 Cheap Mods 9, EV 10 (14 h), 4-Stroke 3 (13 h). Speko $3.31.

## P-20261214-2 | PENDING | Car Long-form: make and upload 1 video (trig_01FJNmEXwyaYXbZP7Jb1Kiib)
- Date: 2026-12-14
- Why it could not be applied: update_trigger refused (same approval error as above).
- Change type: edit prompt
- EXACT change:
  - FIND: `Then try update_video_thumbnail with the thumbnail's raw.githubusercontent URL (it needs a verified channel; if refused, skip it and say so).`
  - REPLACE WITH: `Do NOT call update_video_thumbnail: YouTube has refused every custom thumbnail (7 refusals Dec 10-14, channel not verified) and each attempt wastes quota and run time. Skip it, and also skip making the thumbnail image (step 6) and its self-review item (10), until a report or the optimizer says the channel is verified.`
- Hypothesis: removes wasted calls and render time with no loss (no thumbnail has ever been accepted).
- Metric: zero update_video_thumbnail failures in get_action_history; long-form run time.
- Baseline: 7 refused thumbnail updates Dec 10-14 (plus 3 earlier malformed-param failures).

## P-20261216-1 | PENDING | Car Shorts: make and upload 1 Short (5 a day) (trig_01Y7VekFHQDefobVs1gTJmPV)
- Date: 2026-12-16
- Why it could not be applied: update_trigger denied: "Permission for this action was denied by the Claude Code auto mode classifier" (no explanation given).
- Change type: cadence (quality over volume, g2: drop the weakest Shorts slot, 15:23 PT, 5 -> 4 Shorts a day)
- EXACT change: old cron `CRON_TZ=America/Los_Angeles 23 7,10,15,17,21 * * *` -> new cron `CRON_TZ=America/Los_Angeles 23 7,10,17,21 * * *`
- Hypothesis: the 15:23 PT slot (publishes about 23:40Z) is the weakest; dropping it raises views per Short, adds variety per video and saves a little voice credit.
- Metric: median views at 48 h of the latest 10 uploads vs the 10 before; revert if no better after 5 days.
- Baseline: 48 h median 30 (latest 10 with 48 h data) vs 42 (the 10 before); the drop is largely two hits in the earlier group, and at 24 h it is not falling (18.5 vs 14.5), so this is a weak case. 24 h views by slot: 15:23 PT median about 13, next weakest 10:23 PT about 22 (n=5 each).
- Update 2026-12-17: views per upload at 48 h are no longer falling (median 31.5 for the latest 10 vs 18 for the 10 before), so the case for this cut is gone; optimizer suggests rejecting it.
- Update 2026-12-18: new evidence reverses the Dec 17 note. Shorts published in the 23:xx UTC slot (15:23 PT) got 10 (Tire Sidewall, 12 h) and 4 (Boxster Build Math, 11 h); the 18:xx UTC slot (10:23 PT) got 3 and 4 (Mustang vs Lamborghini, Metal Shaving). Insights hour table: 18-23 UTC median 17.5 (n=14) vs 00-05 UTC 87 (n=24). Optimizer now suggests APPROVING this cut (15:23 PT) and judging 10:23 PT next.
