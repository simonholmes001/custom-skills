---
"custom-skills": patch
---

Add the Codex PR review used in Tempo. It reviews every push to a PR targeting `main`, and the check fails when the `OPENAI_API_KEY` secret is missing, the API call fails, the output is invalid, the diff is over 120,000 characters or there are Critical/High findings. To enable it, set the `OPENAI_API_KEY` repository secret.
