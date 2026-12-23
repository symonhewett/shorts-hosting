# Watchdog status (2026-12-23 12:53 PT / 20:53 UTC)

Overall: ROADBLOCK

1. Scheduled tasks: PASS. All 8 enabled tasks have last_run SUCCEEDED, none suspended or ended (watchdog's own run pending). Long-form 20:51Z run lasted 23 s and succeeded without an upload (balance below its $1.50 floor).
2. Uploads: FAIL. Last 24 h: 4 Shorts (23:49Z, 01:41Z, 15:51Z, 18:40Z), 0 long-form. Missed: Short 21:23 PT slot (05:23Z, run succeeded without upload); long-form 12:47 PT and 18:47 PT Dec 22 (none). Last long-form 2026-12-18 21:42Z (5 days). No refused upload_video in get_action_history since the Dec 11 daily cap; only thumbnail refusals (channel unverified).
3. Speko credit: FAIL. $1.24 (under $2.00, auto top-up off). Below the $1.50 long-form floor, so long-form is blocked. Shorts stop at $1.00 (about $0.24 headroom).
4. Channel signals: PASS. All 85 videos public; no comments returned for the last 5 days; recent Shorts have views (newest 10 at 2 h, gas+brake Short 1 view at 21 h).
5. Repo: PASS. No MP4s in repo root; requests.md last changed 2026-12-23.
5b. Pending proposals: 6 (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
