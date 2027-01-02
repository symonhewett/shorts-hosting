# Watchdog status (2027-01-02 04:53 UTC / 2027-01-01 20:53 PT)

- 1 Task health: FAIL (soft). All enabled tasks last_run SUCCEEDED, none suspended/ended. But the Shorts (01:23Z) and long-form (02:51Z) runs finished in ~20 s, i.e. they skipped without uploading (credit gate).
- 2 Uploads: FAIL. Newest upload 2026-12-28 18:53Z; zero uploads in the last ~4.4 days; every Shorts/long-form slot since is missing. get_action_history shows no failed uploads (no refusals), so runs are skipping before upload.
- 3 Credit: FAIL. Speko balance $0.998, below the $1.00 Shorts and $1.50 long-form stop thresholds; auto top-up off.
- 4 Channel signals: not assessable (no new uploads); thumbnail refusals (channel unverified) continue, known; last comment-reply action 2026-12-28.
- 5 Repo: PASS. No MP4 in root; requests.md updated 2027-01-01.
- 5b Pending proposals: 6 PENDING (P-20261211-1/2/3, P-20261214-1/2, P-20261216-1).
