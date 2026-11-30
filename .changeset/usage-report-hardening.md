---
"custom-skills": patch
---

Usage report installer: an existing config that is unreadable, has no recipient or has no valid repository list now makes the installer fail with a setup hint, and no weekly job is installed. Before, every Monday run would have failed. The report's state and review-cache files are now re-locked to owner-only permissions on every write, not only when they are first created.
