# Watchdog status — 2026-12-21 20:53 PT (2026-12-22 04:53 UTC)

**Result: ROADBLOCK** (3 problems)

1. Scheduled tasks: PASS. All enabled tasks' last_run SUCCEEDED (Shorts 17:23 PT ok, comments 19:17, snapshots 20:41 PT, 3D practice 14:31 PT, trend scout 14:11 PT, optimizer 03:37 PT). None suspended or ended unexpectedly. The long-form run (18:47 PT) "succeeded" in about 19 s with no upload (credit gate).
2. Expected uploads: FAIL (long-form only). Shorts: 5 of 5 slots in the last 24 h published (05:46Z, 15:43Z, 18:51Z, 23:43Z, 01:45Z), all public; the 21:23 PT slot has not fired yet. Long-form: none since 2026-12-18 21:42Z; slots 18:47 PT Dec 20 and 12:47 / 18:47 PT Dec 21 all ran without uploading. get_action_history: no quota or daily-limit refusals since Dec 11; only thumbnail refusals (channel not verified). Cause is Speko credit.
3. Speko credit: FAIL. Balance $1.36, below $2.00 and below the $1.50 long-form floor (long-form blocked). Shorts floor $1.00 reached in about 3 days at about $0.12/day; auto top-up is off.
4. Channel signals: PASS. 78 of 78 videos public; no zero-view videos older than 24 h; no comments in the last 3 days (none unanswered); titles look fine.
5. Repo: PASS. No leftover MP4 in root; requests.md changed today.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1). Awaiting owner approval in chat.
