#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node scripts/repository-checks.mjs workflows
scanner=$(node scripts/security-tools.mjs)
"$scanner" git --redact --log-opts=--all .
mkdir -p .artifacts
git diff --cached --no-ext-diff > .artifacts/staged-security.diff
"$scanner" stdin --redact < .artifacts/staged-security.diff
if [ -f package-lock.json ]; then
    npm audit --audit-level=high
else
    printf '%s\n' 'Dependency audit: no npm dependency manifest; Node standard-library tooling only.'
fi
