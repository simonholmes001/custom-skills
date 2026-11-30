---
"custom-skills": minor
---

Add a visible CI check budget to the global rules (`AGENTS.md` §6) and to the `repository-bootstrap` skill:
- exactly five required checks, enforced in every repository;
- at most 8 visible checks on a typical PR and never more than 10, counting skipped and third-party checks;
- change detection, changeset, script tests and per-component tests folded into one job per component;
- security scans folded into one `Security Scan` job, and CodeQL into one all-language job;
- a single secret scanner, no duplicate checks, and each repository's expected checks listed in its README.
