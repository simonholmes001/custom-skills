# Custom Skills

[![Last Commit](https://img.shields.io/github/last-commit/simonholmes001/custom-skills/main)](https://github.com/simonholmes001/custom-skills/commits/main)
[![Open Issues](https://img.shields.io/github/issues/simonholmes001/custom-skills)](https://github.com/simonholmes001/custom-skills/issues)
[![Open PRs](https://img.shields.io/github/issues-pr/simonholmes001/custom-skills)](https://github.com/simonholmes001/custom-skills/pulls)
[![AI Skills](https://img.shields.io/badge/AI-Skills%20Catalog-0A66C2)](https://github.com/simonholmes001/custom-skills)

This repository provides a reusable catalog of custom AI assistant skills.

## Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/simonholmes001/custom-skills.git
   cd custom-skills
   ```
2. Copy skills into your local skills directory:
   ```bash
   rsync -a --delete --exclude '.git/' --exclude '__pycache__/' ./ ~/.codex/skills/
   ```
3. Start your assistant runtime and use skills from this catalog.

## How To Use Skills

- Browse available skills in `CATALOG.md`.
- Open each skill's `SKILL.md` to understand trigger conditions, workflow, and constraints.
- Invoke skills in your assistant by:
  - naming the skill directly (for example `$api-design`), or
  - using a request that clearly matches a skill's described use case.
- Treat `.system/` content as system-level support skills and assets rather than regular domain skills.

## Assistant Compatibility

- Skills in this repository are designed to be interchangeable across Codex, Claude, and GitHub Copilot agent workflows.
- Trigger phrases and exact behavior can vary by runtime, but the skill structure (`SKILL.md`, `references/`, `scripts/`, `assets/`) remains portable.
- For best results, validate new or changed skills in each assistant environment where you plan to use them.

## Repository Layout

- `CATALOG.md`: high-level skill catalog/index.
- `<skill-name>/SKILL.md`: primary instructions for each skill.
- `<skill-name>/references/`: supporting standards, templates, and source-backed guidance.
- `<skill-name>/scripts/`: helper scripts used by some skills.
- `<skill-name>/assets/`: images or static assets used by some skills.
- `.system/`: system-level skills and support assets/scripts.

## Contributing and Authoring

Contributions are welcome. If you want to add a new skill or improve an existing one:

1. Fork this repository (or create a branch if you already have write access).
2. Make your changes in the relevant skill folder.
3. Keep the main instructions in `SKILL.md`.
4. Add or update `references/` content for non-obvious or source-backed guidance.
5. Keep helper scripts scoped and repeatable.
6. Update `CATALOG.md` if you add, remove, or repurpose a skill.
7. Validate your change in local runs for the assistants you support (Codex, Claude, and/or GitHub Copilot).
8. Open a pull request that includes:
- what changed
- why it changed
- how you validated it
- any behavior changes or migration notes users should know

## Compatibility and Scope

- This repository stores skill content; execution happens when consumed by an assistant runtime (such as Codex, Claude, or GitHub Copilot).
- Skill behavior can vary with runtime updates; validate important changes in your environment.

## License

No root license file is currently defined for this repository. Add a `LICENSE` file before broad redistribution.

## Codex PR Review

Every PR targeting `main` gets a `Codex Review` check (`.github/workflows/codex-pr-review.yaml`, copied from `tinyrobotcompany/Tempo`). It runs when the PR is opened, reopened or marked ready for review, and again on every push.

- It runs on `pull_request_target` from the trusted base commit. PR-head code is never executed, and changes to the workflow only take effect after they merge to `main`.
- It fails closed when the `OPENAI_API_KEY` secret is missing, the API call fails, the output is incomplete or invalid, the head/base changes during the review, the diff exceeds 120,000 characters (split the PR instead), or there are Critical/High findings.
- Setup: add the repository secret with `gh secret set OPENAI_API_KEY -R simonholmes001/custom-skills` (it prompts for the value). An optional repository variable, `CODEX_REVIEW_MODEL`, overrides the default `gpt-5.5`.
- Offline tests: `node --test .github/scripts/*.test.mjs`.
