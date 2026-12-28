# Watchdog status - 2026-12-27 16:53 PST (2026-12-28 00:53 UTC)

Overall: ROADBLOCK

1. Scheduled tasks: PASS. All enabled tasks (Shorts, long-form, comments, snapshots, trend scout, optimizer, 3D practice, watchdog) fired on time, last_run SUCCEEDED, none suspended or ended. But Shorts 15:23 run (finished in 37 s) and long-form 12:47 run (17 s) succeeded WITHOUT an upload.
2. Uploads: FAIL. Last 24 h: only 2 Shorts (07:54 and 10:40 PST). Missing: Dec 26 17:23 and 21:23 Shorts, Dec 26 18:47 and Dec 27 12:47 long-forms, Dec 27 15:23 Short (no repo commit, no upload). No long-form since Dec 18. get_action_history shows no failed upload_video (runs skipped before uploading, likely Speko credit gate).
3. Speko credit: FAIL. $1.02 (limit $2.00). Long-form stops under $1.50, Shorts under $1.00. Auto top-up off. About 0-1 days left.
4. Channel signals: NOT CHECKED this run. Windsor YouTube API quota is used up until midnight PT ("daily YouTube API quota of Windsor.ai is used up"). Last check (12:53 PST) was clean.
5. Repo: PASS. No MP4s in root; requests.md changed today.
5b. Pending proposals: 6 PENDING (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
