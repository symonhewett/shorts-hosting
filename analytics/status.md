# Watchdog status

Checked: 2026-12-18 04:53 UTC (Dec 17, 20:53 PT)

- Scheduled tasks: PASS. All recurring tasks enabled, none suspended or ended; last_run SUCCEEDED for Shorts (01:23Z), long-form (02:51Z), comment replies (03:18Z), snapshots (04:41Z), optimizer (Dec 17 11:37Z), trend scout (Dec 17 22:11Z). Crons unchanged (Shorts 07:23/10:23/15:23/17:23/21:23 PT; long-form 12:47/18:47 PT). One-shots fired as planned.
- Expected uploads: FAIL. The 12:47 PT long-form slot of Dec 17 (20:47Z) has no upload: no long video between 03:32Z Dec 17 and 03:15Z Dec 18 (Windsor list and action history). Task state shows last_run succeeded without an upload, no refused upload_video in action history. All 4 due Shorts (07:23, 10:23, 15:23, 17:23 PT) and the 18:47 PT long-form published; 21:23 PT Short not yet due.
- Action history: WARN. No refused uploads or replies. update_video_thumbnail refused every time (latest 2026-12-18 03:15Z): "The authenticated user doesn't have permissions to upload and set custom video thumbnails" (channel not verified).
- Speko credit: FAIL. $1.73 (under the $2.00 line; was $2.02 at Dec 17 20:55Z). Long-forms stop under $1.50, Shorts under $1.00; long-forms likely stop within about a day, Shorts in 1-3 days.
- Channel signals: PASS. 64 videos, all public; none older than 24 h at zero views; titles fine. Only unanswered comment (Dec 16) is a promotional/spam one that is deliberately skipped. Watch: long-forms get 1-17 views.
- Repo: PASS. No MP4 in root; requests.md updated Dec 17 17:39 PT.
- Pending proposals: 6 PENDING (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
