# Watchdog status - 2026-12-28 00:53 PST (2026-12-28 08:53 UTC)

Overall: ROADBLOCK

1. Scheduled tasks: PASS. All enabled tasks (Shorts, long-form, comments, snapshots, trend scout, optimizer, 3D practice, watchdog) fired on schedule, last_run SUCCEEDED, none suspended/ended/disabled unexpectedly. Shorts cron unchanged (07,10,15,17,21 :23 PT), long-form 12:47 and 18:47 PT. But the recent Shorts and long-form runs finished in 20-40 s, i.e. succeeded WITHOUT an upload (skipped early).
2. Uploads: FAIL. Last upload 2026-12-27 18:40Z (10:40 PST). Nothing since: missed long-form 12:47 PT, Shorts 15:23, 17:23 and 21:23 PT, long-form 18:47 PT (all Dec 27). Only 2 uploads in the last 24 h (plan 7/day). No failed upload_video in get_action_history since Dec 18 (only old thumbnail refusals, channel not verified), so the runs skip before upload; most likely the Speko credit gate.
3. Speko credit: FAIL. $1.02 (limit $2.00; Shorts stop under $1.00, long-form under $1.50 so long-form is already blocked), auto top-up off. Hours, not days, of Shorts left.
4. Channel signals: PARTIAL PASS. All 100 listed videos are public; no zero-view videos older than 24 h. One comment (published 2026-12-27 23:50Z) still shows reply_count 0 after 9 h (possibly Windsor lag; the last reply action in history was 2026-12-16).
5. Repo: PASS. No MP4 in root; requests.md changed 2026-12-27.
5b. Pending proposals: 6 PENDING (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
