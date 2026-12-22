# Watchdog status — 2026-12-22 12:55 PT (2026-12-22 20:55 UTC)

**Result: ROADBLOCK** (3 problems)

1. Scheduled tasks: PASS. All enabled tasks' last_run SUCCEEDED or running now (Shorts 18:23Z ok, comments 19:18Z ok, snapshots 16:50Z ok, long-form 20:51Z pending/in progress, 3D practice 17:31Z ok, optimizer 11:37Z ok, trend scout 10:11Z ok, watchdog running). Shorts cron unchanged (07,10,15,17,21 :23 PT). None suspended or ended unexpectedly.
2. Expected uploads: FAIL (long-form only). Shorts 5/5 slots in last 24 h published, all public (23:43Z, 01:46Z, 05:48Z, 15:44Z, 18:47Z). Long-form 0 since 2026-12-18 21:42Z (about 4 days; 6 consecutive slots missed: Dec 19, 20, 21 both slots, plus the 02:47Z slot today). Runs "succeeded" without upload (stopped at Speko floor). get_action_history: no failed upload_video since 2026-12-11 04:10Z ("exceeded the number of videos they may upload"); only thumbnail refusals (channel not verified).
3. Speko credit: FAIL. credits_balance_get = $1.31 (auto top-up off): below $2.00 alert and below the $1.50 long-form floor; Shorts floor $1.00. Shorts burn is only ~$0.01-0.02 each, so Shorts continue for roughly 1-2 weeks; long-forms are blocked until topped up.
4. Channel signals: PASS. Newest uploads public; no zero-view video older than 24 h; no comments in last 3 days (none unanswered); titles fine.
5. Repo: PASS. No leftover MP4 in root; requests.md updated 2026-12-22 09:31 PT.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
