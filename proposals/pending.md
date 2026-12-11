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
  - FIND: `teases a twist ('Why X ...', 'What if ...', 'Stop doing Y', 'N mods that ...') ending in ' #shorts', and 2-3 topical hashtags in the description`
  - REPLACE WITH: `teases a twist ('Why X ...', 'What if ...', 'Stop doing Y', 'N mods that ...'), plain and keyword-first, 20-45 characters, with NO ' #shorts' suffix, and 2-3 topical hashtags in the description with #shorts first`
  - FIND: `a title ending in ' #shorts' (max 100 chars)`
  - REPLACE WITH: `a plain keyword-first title without a ' #shorts' suffix (max 100 chars)`
- Hypothesis: the suffix wastes title space and is not needed for Shorts classification.
- Metric: views at 24 h and 72 h of plain-title Shorts vs #shorts-title Shorts.
- Baseline (Dec 11, ~24-30 h old): no #shorts n=8 median 95 views vs #shorts n=9 median 18 (confounded with upload order and topic).
