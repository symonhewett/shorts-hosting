# Watchdog status
Checked: 2026-12-26 08:53 UTC (00:53 PT)

1. Task health: PASS - all 7 enabled tasks fired on schedule, none failed or suspended. But the Shorts run of 21:23 PT (05:23Z) and the long-form runs of 12:47/18:47 PT (last 02:51Z) ended "succeeded" after only 24-30 s with no upload (early exit, probably a credit/pre-flight gate).
2. Expected uploads: FAIL - Shorts 07:23, 10:23, 15:23, 17:23 slots published (07:36, 10:43, 15:41, 17:43 PT). Shorts 21:23 PT Dec 25 slot: no upload (run succeeded in 30 s). Long-form: 0 of 2 slots on Dec 25; last long-form published 2026-12-18 21:42Z (8 days ago). No refused uploads in get_action_history (no daily limit or quota errors; only thumbnail refusals, channel not verified).
3. Credit: FAIL - Speko balance $1.09 (under $2.00). Long-form gate ($1.50) already blocks; Shorts stop at $1.00.
4. Channel signals: PASS - all 95 videos public; newest uploads have views; no comment rows in the last 2 days; titles look normal.
5. Repo: PASS - no MP4 in root; requests.md last changed 2026-12-25 17:43 PT.
5b. Pending proposals: 6 (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
