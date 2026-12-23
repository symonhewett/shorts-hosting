# Watchdog status — 2026-12-22 16:55 PT (2026-12-23 00:55 UTC)

**Result: ROADBLOCK** (3 problems)

1. Scheduled tasks: PASS. All enabled tasks' last_run SUCCEEDED (Shorts 23:23Z, comments 23:18Z, snapshots 22:41Z, long-form 20:51Z, 3D practice 22:31Z, optimizer 11:37Z, trend scout 22:11Z). Shorts cron unchanged (07,10,15,17,21 :23 PT); long-form 12:47,18:47 PT. None suspended or ended unexpectedly.
2. Expected uploads: FAIL (long-form only). Shorts: 7 uploads in last 24 h, all 5 slots covered, all public (latest 23:49Z). Long-form: none since 2026-12-18 21:42Z (about 4.8 days); the 12:47 PT run (20:51Z) finished in about 2 min with status SUCCEEDED but no upload (stopped at the Speko floor). get_action_history: no failed upload_video since 2026-12-11 04:10Z ("exceeded the number of videos they may upload"); only thumbnail refusals (channel not verified).
3. Speko credit: FAIL. credits_balance_get = $1.29 (auto top-up off): below $2.00 alert and below the $1.50 long-form floor; Shorts floor $1.00 (about 0.01-0.02 each, so roughly 1-2 weeks of Shorts left). Long-forms blocked until topped up.
4. Channel signals: PASS. 82/82 videos public; no zero-view video older than 24 h; no unanswered comments in last 4 days; titles fine.
5. Repo: PASS. No leftover MP4 in root; requests.md updated 2026-12-22 15:49 PT.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
