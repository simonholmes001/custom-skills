---
"custom-skills": patch
---

Make monthly and manual skills syncs retry failed GitHub fetches up to three times, 30 seconds apart, and request a macOS notification when a sync fails. Existing links remain available after fetch failures. Notification delivery depends on macOS settings. After merging, run scripts/sync-local.sh to update the local script; no LaunchAgent reinstall is needed.
