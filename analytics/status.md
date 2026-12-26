# Watchdog status
Checked: 2026-12-26 12:55 UTC (04:55 PT)

1. Task health: PASS (with caveat) - all 7 enabled tasks fired on schedule, none failed or suspended. But the last long-form runs (02:51Z) and the 21:23 PT Short (05:23Z) were marked succeeded after only 24-30 s with no upload (early exit, matches the credit gates).
2. Expected uploads: FAIL - Shorts 07:23, 10:23, 15:23, 17:23 PT slots of Dec 25 published (07:36, 10:43, 15:41, 17:43). The 21:23 PT slot (05:23Z) produced no upload. Long-form: 0 of 2 slots on Dec 25 published; the last long-form was published 2026-12-18 21:42Z (8 days ago). No refused uploads in get_action_history (no daily limit or quota errors; only thumbnail refusals, channel not verified).
3. Credit: FAIL - Speko balance $1.09 (under $2.00, auto top-up off). Long-form gate ($1.50) is already blocking; Shorts stop at $1.00, so about 1-3 Shorts remain (roughly $0.02 each, so earlier gates may be stricter). At the $1.5-2 a day rate, under 1 day left.
4. Channel signals: PASS - all videos public, new uploads have views; no comment rows needing reply; titles look normal.
5. Repo: PASS - no MP4 in repo root; requests.md last changed 2026-12-26 02:12 PT.
5b. Pending proposals: 6 (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
