# Watchdog status — 2026-12-30 08:55 PT (16:55 UTC)

1. Scheduled tasks: PASS on run status (all recurring tasks enabled, last_run SUCCEEDED, none suspended or ended). But Shorts (15:23Z run) and long-form runs finish in ~20 s, i.e. they skip because of credit.
2. Uploads: FAIL. Newest video published 2026-12-28 18:53Z, about 46 h ago, 0 uploads since vs 7/day planned. Runs SUCCEEDED without an upload. get_action_history: no refused upload; only old thumbnail refusals (channel not verified).
3. Speko credit: FAIL. $0.9978, auto top-up off. Below the Shorts floor ($1.00) and long-form floor ($1.50), so every run skips.
4. Channel signals: PASS. 102 videos, all public; no zero-view drop flagged.
5. Repo: PASS. No MP4 in repo root; requests.md changed 2026-12-30.
5b. Pending proposals: 6 (P-20261211-1, P-20261211-2, P-20261211-3, P-20261214-1, P-20261214-2, P-20261216-1).
