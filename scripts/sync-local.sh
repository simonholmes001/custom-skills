#!/usr/bin/env bash
# Keep this machine's Codex and Claude configuration in step with this repository.
#
# 1. Fast-forwards the local clone to origin/main (only when it is on main).
# 2. Links ~/.codex/skills to this clone, so Codex reads every skill from it. An existing
#    ~/.codex/skills directory (e.g. an old rsync copy) is backed up first.
# 3. Links ~/.codex/AGENTS.md and ~/.claude/CLAUDE.md to global-instructions/. An existing
#    regular file is backed up first.
# 4. Links every skill (top-level directory containing SKILL.md) into ~/.claude/skills/
#    and prunes links to skills that no longer exist. A real directory with the same name
#    as a repo skill is never moved or replaced; it is reported as a conflict.
#
# Safe to run repeatedly. Every step runs even if an earlier one failed, so the machine
# stays as usable as possible. Exits non-zero if any step failed; each failure is logged
# with "ERROR".
set -uo pipefail

SKILLS_REPO="${SKILLS_REPO:-$(cd "$(dirname "$0")/.." && pwd)}"
CODEX_HOME_DIR="${CODEX_HOME:-$HOME/.codex}"
CLAUDE_HOME_DIR="${CLAUDE_HOME:-$HOME/.claude}"
status=0

log() { printf '%s custom-skills-sync: %s\n' "$(date '+%Y-%m-%dT%H:%M:%S')" "$*"; }
error() { log "ERROR: $*"; status=1; }

# Retry fetch only: merge conflicts and link errors require intervention, not retries.
fetch_with_retries() {
  local attempt
  for attempt in 1 2 3; do
    if GIT_TERMINAL_PROMPT=0 git -C "$SKILLS_REPO" fetch --quiet --prune origin; then
      return 0
    fi
    if [ "$attempt" -lt 3 ]; then
      log "fetch attempt $attempt/3 failed; retrying in 30 seconds"
      sleep 30
    fi
  done
  error "fetch from origin failed after 3 attempts"
  return 1
}

notify_failure() {
  # Static text avoids injecting repository paths or error output into AppleScript.
  if ! osascript -e 'display notification "Sync failed. Check the sync output or ~/Library/Logs/custom-skills-sync.log, then run sync-local.sh again." with title "Custom skills sync failed"'; then
    log "WARNING: failure notification could not be delivered; see ERROR lines above"
  fi
}

update_clone() {
  local branch
  branch="$(git -C "$SKILLS_REPO" symbolic-ref --quiet --short HEAD 2>/dev/null || echo detached)"
  if [ "$branch" != "main" ]; then
    log "clone is on '$branch', not main; skipping update"
    return 0
  fi
  if ! fetch_with_retries; then
    return 1
  fi
  if ! git -C "$SKILLS_REPO" merge --quiet --ff-only origin/main; then
    error "cannot fast-forward main to origin/main (local commits or conflicting local edits); resolve manually"
    return 1
  fi
  log "clone at $(git -C "$SKILLS_REPO" rev-parse --short HEAD)"
}

# link <target> <link_path> <existing-entry policy>
#   backup-file: back up an existing regular file; refuse a directory
#   backup-any:  back up an existing file or directory
#   refuse:      never touch an existing non-symlink entry; report a conflict
# Any existing symlink at link_path is replaced. Returns non-zero (and sets status) on failure.
link() {
  local target="$1" path="$2" policy="$3" backup
  if ! mkdir -p "$(dirname "$path")"; then
    error "cannot create $(dirname "$path")"
    return 1
  fi
  if [ -L "$path" ]; then
    [ "$(readlink "$path")" = "$target" ] && return 0
    if ! rm "$path"; then
      error "cannot remove outdated link $path"
      return 1
    fi
  elif [ -e "$path" ]; then
    if [ "$policy" = "refuse" ] || { [ "$policy" = "backup-file" ] && [ ! -f "$path" ]; }; then
      error "conflict: $path exists and is not a link; left untouched. Move or rename it, then sync again"
      return 1
    fi
    backup="$path.backup-$(date '+%Y%m%d%H%M%S')"
    if ! mv "$path" "$backup"; then
      error "cannot back up $path"
      return 1
    fi
    log "backed up existing $path to $backup"
  fi
  if ! ln -s "$target" "$path"; then
    error "cannot link $path -> $target"
    return 1
  fi
  log "linked $path -> $target"
}

link_claude_skills() {
  local skills_dir="$CLAUDE_HOME_DIR/skills" dir name entry target
  if ! mkdir -p "$skills_dir"; then
    error "cannot create $skills_dir; Claude skills not linked"
    return 1
  fi
  for dir in "$SKILLS_REPO"/*/; do
    dir="${dir%/}"
    name="$(basename "$dir")"
    [ -f "$dir/SKILL.md" ] || continue
    link "$dir" "$skills_dir/$name" refuse
  done
  for entry in "$skills_dir"/*; do
    [ -L "$entry" ] || continue
    target="$(readlink "$entry")"
    case "$target" in
      "$SKILLS_REPO"/*)
        if [ ! -e "$entry" ]; then
          if rm "$entry"; then log "pruned dangling link $entry"; else error "cannot prune $entry"; fi
        fi
        ;;
    esac
  done
}

update_clone
link "$SKILLS_REPO" "$CODEX_HOME_DIR/skills" backup-any
link "$SKILLS_REPO/global-instructions/AGENTS.md" "$CODEX_HOME_DIR/AGENTS.md" backup-file
link "$SKILLS_REPO/global-instructions/CLAUDE.md" "$CLAUDE_HOME_DIR/CLAUDE.md" backup-file
link_claude_skills
if [ "$status" -ne 0 ]; then notify_failure; fi
exit "$status"
