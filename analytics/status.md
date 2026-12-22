# Watchdog status — 2026-12-21 16:53 PT (2026-12-22 00:53 UTC)

**Result: ROADBLOCK** (3 problems)

1. Scheduled tasks: PASS. All enabled tasks' last_run SUCCEEDED, none suspended or ended unexpectedly (Shorts 15:23 PT run ok; long-form 12:47 PT run "succeeded" in about 40 s with no upload because of the credit gate).
2. Expected uploads: FAIL (long-form only). Shorts: 5 of 5 slots in the last 24 h published (02:02Z, 05:46Z, 15:43Z, 18:51Z, 23:43Z), all public. Long-form: none since 2026-12-18 21:42Z; slots 18:47 PT Dec 20 and 12:47 PT Dec 21 missed (about 7 long-form slots missed since Dec 18). get_action_history: only failures are thumbnail refusals (channel not verified) and the old Dec 11 upload-cap error; no quota/daily-limit refusals now. Cause is Speko credit, not YouTube.
3. Speko credit: FAIL. Balance $1.38, below $2.00 and below the $1.50 long-form floor, so long-form stays blocked; Shorts floor is $1.00, reached in about 3 days at about $0.12/day (5 Shorts), empty in about 11 days.
4. Channel signals: PASS. 77 of 77 videos public; no zero-view videos older than 24 h; no comments in the last 3 days (none unanswered); titles look fine.
5. Repo: PASS. No leftover MP4 in root; requests.md changed today.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1). Awaiting owner approval in chat.
