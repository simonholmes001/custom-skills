---
"custom-skills": patch
---

Claude Code workflows may now run in Auto mode as well as Manual or accept-edits mode, provided `"permissions": { "ask": ["Workflow"] }` is in `~/.claude/settings.json`. That rule keeps the launch prompt on before every workflow launch, so Simon still approves each run (the whole script, including every agent prompt) and its reported results, while individual agent actions no longer each need his approval. Removing `Workflow` from the `ask` rules is forbidden, like a `Workflow` allow rule. If a launch ever runs without the prompt, the run is stopped and Manual or accept-edits mode is used until the cause is fixed.
