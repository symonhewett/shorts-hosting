# Watchdog status

Run: 2026-12-25 08:55 UTC (2026-12-25 00:55 PT)

1. Scheduled tasks: PASS. All 7 enabled tasks have last_run SUCCEEDED, none suspended/ended unexpectedly (Shorts 05:23Z, long-form 02:51Z, comments 07:18Z, snapshots 04:41Z, optimizer 11:37Z Dec 24, trend scout 22:11Z, 3D practice 06:31Z). Shorts cron unchanged: 23 7,10,15,17,21 PT. Long-form 47 12,18 PT.
2. Uploads: FAIL. Shorts 07:23/10:23/15:23/17:23 PT Dec 24 published (15:49Z, 18:51Z, 23:42Z, 01:41Z). Shorts 21:23 PT slot (fired 05:23Z, run succeeded in 35 s) MISSING: no upload by 08:55Z. Long-form 12:47 and 18:47 PT Dec 24 MISSING (runs succeeded in about 20 s, no upload); last long-form was 2026-12-18 21:42Z. Windsor action history shows no refused upload_video since 2026-12-11 (no daily limit/quota errors), so these are skipped runs, consistent with the credit floors.
3. Credit: FAIL. Speko balance $1.15, auto top-up off. Under $2.00 and under the $1.50 long-form floor (long-form blocked); $0.15 above the $1.00 Shorts floor, so at most one more Short.
4. Channel signals: PASS. All 91 videos public. No comments with reply_count 0 in last 3 days. Newest videos older than 24 h have views above zero (lowest: gas+brake Short 2 views, premium gas 6), no broken titles.
5. Repo: PASS. No MP4 in root; requests.md last changed 2026-12-24 15:42 PT.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
