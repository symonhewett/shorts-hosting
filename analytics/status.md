# Watchdog status - 2026-12-29 04:55 UTC (20:55 PT Dec 28)

Overall: ROADBLOCK (Speko credit gate, missing uploads, Windsor quota exhausted, 6 pending proposals)

1. Scheduled tasks: PASS (with caveat). All 7 enabled tasks have last_run SUCCEEDED, none suspended or ended (Shorts 01:23Z, long-form 02:51Z, comments 03:19Z, snapshots 04:41Z, trend scout 22:11Z, optimizer 11:37Z, 3D practice 22:31Z). Caveat: Shorts run took 25 s and long-form run 21 s, i.e. exited early without making a video (credit gate).
2. Uploads: FAIL. Only 2 uploads in the last 24 h (15:37Z and 18:52Z Dec 28; plan 7). Nothing since 18:52Z (10 h). Slots missed: Shorts 15:23, 17:23, 21:23 PT Dec 28 (run 21:23 PT Dec 27 also none), long-form 12:47 PT Dec 28 and 18:47 PT Dec 28. All runs SUCCEEDED without an upload. get_action_history shows no failed upload_video (no daily-limit or quota refusal), so cause is the credit gate, not YouTube.
3. Speko credit: FAIL. $0.9978 (below $1.00 Shorts floor and $1.50 long-form floor), auto top-up off. Videos stay stopped until topped up.
4. Channel signals: UNVERIFIED. Windsor get_data refused: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." Could not check privacy_status, zero-view videos or unanswered comments. Action history: last reply_to_comment succeeded 15:19Z Dec 28; only failures are old thumbnail refusals (channel not verified).
5. Repo: PASS. No MP4s in repo root; requests.md updated 2026-12-28 14:13 PT (<2 days).
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
