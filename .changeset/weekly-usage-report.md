---
"custom-skills": minor
---

Add a weekly usage report, emailed every Monday at 08:00 through Apple Mail. It covers Claude Code tokens (main sessions vs sub-agents and workflow agents), Codex CLI tokens with the latest plan-limit reading, and Codex PR review tokens per repository. Each figure has a cost estimate at the official list prices recorded in `tools/usage-report/pricing.json`. To set it up, run `bash scripts/install-usage-report.sh --to <address>`. The recipient is stored only in a private local config file.
