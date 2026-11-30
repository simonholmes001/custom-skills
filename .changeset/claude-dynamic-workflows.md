---
"custom-skills": minor
---

Claude Code now runs multi-agent work as dynamic workflows instead of hand-managed sub-agents. Simon approves each run through Claude Code's launch prompt, which stays on because workflows run only in Manual or accept-edits mode, with no "don't ask again" and no `Workflow` allow rules. Each run is tried on a small slice first and includes an adversarial verification phase. Every coding agent keeps its own branch and worktree and the full engineering rules, and the default size is `medium`. Each run tracks per-agent token usage in `/workflows`, and a `Large workflow` warning that the plan did not expect pauses the run for Simon. `CLAUDE.md` lists the Claude Code documentation the rules are based on. Codex keeps the Agent in Chief protocol unchanged.
