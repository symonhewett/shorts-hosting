# Watchdog status — 2026-12-31 00:53 PT (2026-12-31 08:53 UTC)

1. Scheduled tasks: PASS on run status (all 8 enabled, none failed/suspended/ended). But Shorts (last 05:23Z) and long-form (last 02:51Z) runs finish in ~20 s: they exit at the credit gate without uploading.
2. Uploads: FAIL. Newest video published 2026-12-28 18:53Z (~62 h ago). All Shorts slots since 17:23 PT Dec 28 and long-form slots 12:47/18:47 PT Dec 29-30 missed; runs SUCCEEDED without an upload. get_action_history: no upload_video since Dec 28 18:52Z, no refused upload (no daily-limit/quota error).
3. Speko credit: FAIL. $0.9978, auto top-up off. Below Shorts floor ($1.00) and long-form floor ($1.50). Nothing publishes until topped up.
4. Channel signals: PASS. Recent uploads public, no private lock seen; no new videos so no view-drop check possible.
5. Repo: PASS. No MP4 in repo root; requests.md changed 2026-12-30.
5b. Pending proposals: 6 (P-20261211-1, -2, -3, P-20261214-1, -2, P-20261216-1).
