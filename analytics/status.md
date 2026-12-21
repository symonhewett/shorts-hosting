# Watchdog status (2026-12-21 04:55 UTC / 2026-12-20 20:55 PT)

- Task health: PASS - all enabled tasks present, none suspended, last_run SUCCEEDED (Shorts 01:23Z, long-form 02:51Z, comments 03:18Z, snapshots 04:41Z, optimizer Dec 20 11:37Z, trend scout 22:11Z, 3D practice 22:31Z). Crons unchanged (Shorts 7,10,15,17,21 PT; long-form 12:47, 18:47 PT).
- Uploads: FAIL - last 24 h: 4 Shorts (15:50Z, 18:41Z, 23:45Z, 02:02Z) = slots 07:23, 10:23, 15:23, 17:23 PT OK; 21:23 PT not yet due. Long-form 12:47 PT and 18:47 PT both MISSING: runs "succeeded" in ~24 s with no upload (skipped, Speko credit under the $1.50 long-form floor). No long-form in 24 h.
- Action history: PASS - no failed upload_video or reply_to_comment since Dec 11; only thumbnail refusals (channel unverified).
- Windsor quota: FAIL - get_data now errors "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." The 21:23 PT Short upload may be refused; channel-signal checks could not be run this time.
- Speko credit: FAIL - $1.43 (under $2.00, auto top-up off). Long-form blocked (<$1.50). Shorts stop at $1.00: about 4 days at 5 Shorts/day (~$0.02 each), assuming no long-forms.
- Channel signals: NOT CHECKED this run (Windsor quota exhausted); last run 00:55Z: all public, no zero-view videos, no unanswered comments.
- Repo: PASS - no MP4s in repo root; requests.md updated Dec 20 18:02 PT.
- Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1)
