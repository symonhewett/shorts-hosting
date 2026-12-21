# Watchdog status — 2026-12-21 12:53 PT (20:53 UTC)

**Result: ROADBLOCK** (3 problems)

1. Scheduled tasks: PASS. All enabled tasks' last_run SUCCEEDED, none suspended or ended unexpectedly. Note: long-form task "succeeded" at 12:51 PT in about 40 s with no upload (credit gate).
2. Expected uploads: FAIL (long-form only). Shorts: 5 of 5 slots in last 24h published (23:46Z, 02:02Z, 05:46Z, 15:43Z, 18:51Z), all public. Long-form: none since 2026-12-18 21:42Z; slots 18:47 PT Dec 20 and 12:47 PT Dec 20 missing (about 8 long-form slots missed since Dec 18). get_action_history: no refused uploads since the Dec 11 upload-cap error; no daily-limit/quota refusals now. Cause is Speko credit (see 3), not YouTube.
3. Speko credit: FAIL. Balance $1.39, below $2.00 and below the $1.50 long-form floor, so long-form is blocked; Shorts floor is $1.00. Measured burn about $0.02-0.03 per Short (about $0.12/day for 5 Shorts), so Shorts hit $1.00 in about 3 days, $0 in about 11 days.
4. Channel signals: PASS. 76 of 76 videos public. Newest videos have views (no zero-view videos older than 24h); no comments in last 3 days so no unanswered ones. Only thumbnail refusals (channel not verified), known.
5. Repo: PASS. No leftover MP4 in root; requests.md changed today.
5b. Pending proposals: 6 (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1). ROADBLOCK-level, awaiting owner approval in chat.
