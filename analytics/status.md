# Watchdog status
Checked: 2026-12-11 04:58 UTC (2026-12-10 20:58 Pacific)

Overall: ROADBLOCK. Pending proposals: 0 (proposals/pending.md does not exist).

1. Scheduled tasks: PASS. All recurring tasks enabled, none suspended or ended; last_run SUCCEEDED for Shorts (01:23Z), long-form (02:51Z, finished 04:11Z), comments, snapshots, trend scout, optimizer. This watchdog's own run is in progress.
2. Uploads: FAIL. The 18:47 PT long-form slot (LSD explainer) was REFUSED at 04:10Z: "YouTube refused the request: HTTP 400 The user has exceeded the number of videos they may upload." The run itself reported SUCCEEDED (no upload, MP4 removed from repo at 20:10 PT). This is YouTube's per-channel upload cap, not Windsor quota: 10 uploads were published in the 24 h before the refusal. All other due slots (10:23, 12:47, 15:23, 17:23 PT) published. The 21:23 PT Short (05:23Z) is next and is likely to be refused too. Earlier refusals: Windsor team limit "1 upload a day" at 05:00Z and 05:08Z Dec 10 (since cleared).
3. Speko credit: PASS. $4.38 (threshold $2.00); about 2-3 days at $1.5-2 a day, top up soon.
4. Channel signals: PASS. All 17 recent videos public; newest older than 24 h have views; all 3 top-level comments have replies. Thumbnail upload refused (channel not verified), known.
5. Repo: PASS. No MP4 in root; requests.md updated 2026-12-10 20:54 PT.
5b. Owner approvals: 0 pending.
