# Watchdog status - 2026-12-28 08:55 PST (2026-12-28 16:55 UTC)

Overall: ROADBLOCK

1. Scheduled tasks: PASS. All enabled tasks last_run SUCCEEDED, none suspended or ended. Shorts cron unchanged (07,10,15,17,21 :23 PT), long-form 12:47 and 18:47 PT. Note: the long-form run of 2026-12-28 02:51Z finished in 20 s, i.e. succeeded WITHOUT an upload (credit gate).
2. Uploads: FAIL. Only 2 uploads in the last 24 h (plan 7/day): Short 2026-12-27 18:40Z (10:23 slot) and Short 2026-12-28 15:38Z (07:23 slot). Missing: Dec 27 long-form 12:47, Shorts 15:23, 17:23, 21:23, long-form 18:47. get_action_history shows no failed upload_video (runs skipped before uploading; cause is the Speko credit gate, not YouTube quota).
3. Speko credit: FAIL. $1.01 (limit $2.00). Shorts stop under $1.00, long-form under $1.50, so long-form is blocked and the next Short may be too. Auto top-up off.
4. Channel signals: PASS. Newest 100 videos all public, no zero-view videos older than 24 h, the one recent comment has a reply. One harmless failed action: "Unknown action: youtube_reply_to_comment" (retried OK).
5. Repo: PASS. No MP4 in root; requests.md changed 2026-12-28.
5b. Pending proposals: 6 PENDING (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
