# Watchdog status - 2026-12-27 20:53 PST (2026-12-28 04:53 UTC)

Overall: ROADBLOCK

1. Scheduled tasks: PASS. All 8 enabled tasks (Shorts, long-form, comments, snapshots, trend scout, optimizer, 3D practice, watchdog) fired on schedule, last_run SUCCEEDED, none suspended/ended/disabled unexpectedly. Shorts cron unchanged (07,10,15,17,21 :23 PT), long-form 12:47 and 18:47 PT. But Shorts 15:23 and 17:23 runs (37 s) and long-form 12:47 (17 s) and 18:47 (21 s) succeeded WITHOUT an upload (skipped early).
2. Uploads: FAIL. Per get_action_history, the last upload was 2026-12-27 18:40Z (10:40 PST). Nothing since: missed Shorts 15:23 and 17:23 PT Dec 27, long-form 12:47 PT Dec 27 (18:47 not yet due), and earlier Dec 26 21:23 Short and Dec 26 18:47 long-form. Only 2 uploads in the last 24 h (plan 7/day). No failed upload_video in history since Dec 18 (only old thumbnail refusals, channel not verified), so runs are skipping before upload (likely credit gate / quota).
3. Speko credit: FAIL. $1.02 (limit $2.00; Shorts stop under $1.00, long-form under $1.50), auto top-up off. Less than a day left.
4. Channel signals: NOT CHECKED. Windsor get_data refused: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." Privacy, comment replies and view drops could not be verified.
5. Repo: PASS. No MP4s in root; requests.md changed 2026-12-27.
5b. Pending proposals: 6 PENDING (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
