---
"custom-skills": patch
---

Stop tracking `.system/` (part 1 of 4; split to stay under the Codex review limit). It holds Codex's own built-in skills, which Codex installs and updates itself in the local clone (`~/.codex/skills` links to it). The repository had kept an April 2026 snapshot that Codex has since changed. `.system/` is now in `.gitignore`, so Codex's updates no longer appear as uncommitted changes or block the sync's fast-forward.
