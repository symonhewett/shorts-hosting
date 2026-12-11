# Watchdog status
Checked: 2026-12-11 08:55 UTC (2026-12-11 00:55 Pacific)

Overall: ROADBLOCK. Pending proposals: 0 (proposals/pending.md does not exist).

1. Scheduled tasks: PASS. All recurring tasks enabled, none ended or suspended; last_run SUCCEEDED for Shorts (05:23Z), long-form (02:51Z), comments (07:17Z), snapshots (04:41Z), trend scout, optimizer. Watchdog run itself in progress.
2. Uploads: FAIL. Long-form 18:47 PT slot refused at 04:10Z: "YouTube refused the request: HTTP 400 The user has exceeded the number of videos they may upload." (YouTube per-channel cap; run still reported SUCCEEDED). Short 21:23 PT slot (05:23Z) ran 44 s, SUCCEEDED, but no upload attempt and no new video (no upload action in history since 04:10Z). Only 4 videos published in the last 24 h (10:23, 12:47, 15:23, 17:23 PT slots). No video published since 01:31Z (about 7.4 h). No 07:23 PT Dec 10 upload either (schedule was changed that day, likely older cron). First refused slot: 18:47 PT long-form.
3. Speko credit: PASS. $4.38 (threshold $2.00), about 2-3 days at $1.5-2/day; top up soon.
4. Channel signals: PASS. All 17 videos public; older videos have views; all 3 top-level comments replied; thumbnails refused (channel unverified, known).
5. Repo: PASS. No MP4 in root; requests.md updated 2026-12-10 17:31 PT (under 2 days).
5b. Owner approvals: 0 pending.
