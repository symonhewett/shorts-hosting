# Watchdog status

Checked: 2026-12-26 04:55 UTC (2026-12-25 20:55 PT)

Overall: ROADBLOCK

- Task health: PASS (with caveat). All 7 enabled tasks last_run SUCCEEDED, none suspended/ended (Shorts 01:23Z, long-form 02:51Z, comments 03:18Z, optimizer 11:37Z Dec 25, snapshots 04:41Z, trend scout 22:11Z, 3D practice 22:31Z). The long-form run (02:51Z) finished in 24 s = succeeded without making or uploading a video.
- Uploads: FAIL. Last 24 h: 4 Shorts published (15:36Z, 18:43Z, 23:41Z Dec 25, 01:43Z Dec 26). Missing: Short slot 21:23 PT Dec 24 (expected ~05:40Z; nothing between 01:41Z and 15:36Z Dec 25; the same slot was also empty Dec 22-23), long-form 12:47 PT and 18:47 PT Dec 25 (runs succeeded in about 25 s with no upload). Last long-form published 2026-12-18 21:42Z (7 days ago). get_action_history: no failed upload_video since 2026-12-11; only old thumbnail refusals (channel not verified).
- Credit: FAIL. Speko balance $1.09, auto top-up off. Long-form blocked (floor $1.50). Shorts stop under $1.00, so at most 1 more Short; effectively 0 days left.
- Windsor/YouTube API quota: FAIL. get_data (comments) refused: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." The 21:23 PT Short (05:23Z) may be refused until the reset (08:00Z).
- Channel signals: PASS (partial). 95 of 95 videos public; no zero-view video older than 24 h; titles normal. Comment-reply check could not run (quota).
- Repo: PASS. No MP4 in repo root; requests.md last changed 2026-12-25 17:43 PT.
- Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1). The owner can approve them in the chat session.
