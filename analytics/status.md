# Watchdog status
Checked: 2026-12-27 00:55 UTC (2026-12-26 16:55 PT)

1. Task health: PASS (caveat) - 7 enabled tasks all fired on schedule, none failed/ended/suspended (Shorts 23:23Z ok + upload, comments 23:18Z ok, long-form 20:51Z "succeeded" in 17 s with no upload = credit-gate early exit, optimizer, snapshots, trend scout, 3D practice ok). Competitor-watch chain ended Dec 21 (one-shots, none queued).
2. Expected uploads: FAIL - Last 24 h (action history): 4 Shorts uploaded (01:42Z, 15:34Z, 18:42Z, 23:45Z). Missing: 21:23 PT Shorts slot (05:23Z Dec 26; also none the nights of Dec 23, 24, 25), long-form 18:47 PT Dec 25 and 12:47 PT Dec 26 (no long-form for ~8 days). No failed upload_video in get_action_history (only old thumbnail refusals: channel not verified). Runs succeed without uploading = credit gate, not API cap.
   Windsor get_data now fails: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." Later slots (17:23, 21:23 PT) may be refused/skipped until reset; title/length/privacy lookups could not be done this run.
3. Credit: FAIL - Speko balance $1.05 (under $2.00, auto top-up off). Long-form gate ($1.50) already blocking; Shorts gate $1.00 means roughly 1-2 more Shorts (about $0.03-0.05 each in the ledger).
4. Channel signals: NOT CHECKED - Windsor quota exhausted, so privacy, views and comment-reply checks were skipped. Last good check (Dec 26 20:55Z): all public, no zero-view videos.
5. Repo: PASS - no MP4 in repo root; requests.md changed 2026-12-26 14:12 PT.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1)
