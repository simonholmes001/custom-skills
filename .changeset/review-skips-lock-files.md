---
"custom-skills": patch
---

The Codex review standard now skips generated dependency lock files (`package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, `pnpm-lock.yaml`, `packages.lock.json`), because one can exceed the review limit on its own and cannot be split. Skipped files are listed with the SHA-256 of their diff in the posted review; the limit still applies to everything else. Switchboard is the reference implementation.
