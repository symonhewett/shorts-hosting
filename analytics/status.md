# Watchdog status - 2026-12-29 00:55 UTC (16:55 PT Dec 28)

Overall: ROADBLOCK (Speko credit gate, missing uploads, Windsor quota exhausted, 6 pending proposals)

1. Scheduled tasks: PASS (with caveat). All 7 enabled tasks have last_run SUCCEEDED, none suspended or ended (Shorts 23:23Z, long-form 20:51Z, comments 23:18Z, snapshots 22:41Z, trend scout 22:11Z, optimizer 11:37Z, 3D practice 22:31Z). Caveat: Shorts run (23:23Z) lasted 20 s and long-form run (20:51Z) lasted 21 s, so both exited early without making a video (credit gate).
2. Uploads: FAIL. Only 2 uploads in the last 24 h (15:37Z and 18:52Z Dec 28, plan 7). Missing: Shorts 17:23 and 21:23 PT Dec 27, long-form 18:47 PT Dec 27 and 12:47 PT Dec 28; Shorts 15:23 PT Dec 28 also looks skipped (run took 20 s, due-check at 17:23 PT). All runs succeeded without an upload. get_action_history shows no failed upload_video (no YouTube daily-limit or quota refusal). Last upload 2026-12-28 18:52Z.
3. Speko credit: FAIL. $0.9978 (below the $1.00 Shorts floor and the $1.50 long-form floor), auto top-up off. Videos stop until topped up.
4. Channel signals: UNVERIFIED. Windsor get_data refused: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." Could not check privacy_status, zero-view videos or unanswered comments. Comment reply at 15:19Z succeeded; only failed actions are old thumbnail refusals (channel not verified) and one 'Unknown action: youtube_reply_to_comment' (15:19Z, retried OK).
5. Repo: PASS. No MP4s in repo root; requests.md updated 2026-12-28 14:13 PT.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
