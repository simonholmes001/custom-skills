import fs from 'node:fs';
import path from 'node:path';
import { listJsonl, jsonLines } from './files.mjs';

// Repository name for a working directory; worktrees count towards their repository.
export function projectName(cwd) {
  if (!cwd) return '(unknown)';
  const parts = cwd.split('/').filter(Boolean);
  const worktrees = parts.indexOf('.worktrees');
  if (worktrees > 0) return parts[worktrees - 1];
  const parent = parts[parts.length - 2] ?? '';
  if (parent.endsWith('-worktrees')) return parent.slice(0, -'-worktrees'.length);
  return parts[parts.length - 1] ?? '(unknown)';
}

// One record per assistant reply. Claude Code writes one line per content block,
// each repeating the same usage, so replies are de-duplicated by message ID.
export function parseClaudeTranscript(text, filePath) {
  const { items, skipped } = jsonLines(text);
  const isSubagentFile = filePath.split(path.sep).includes('subagents');
  const byId = new Map();
  for (const o of items) {
    const usage = o?.message?.usage;
    const id = o?.message?.id;
    if (!usage || !id || byId.has(id)) continue;
    const split = usage.cache_creation;
    byId.set(id, {
      source: 'claude',
      id,
      ts: new Date(o.timestamp),
      model: o.message.model ?? '(unknown)',
      project: projectName(o.cwd),
      agent: isSubagentFile || o.isSidechain ? 'sub' : 'main',
      input: usage.input_tokens ?? 0,
      cacheWrite5m: split ? split.ephemeral_5m_input_tokens ?? 0 : usage.cache_creation_input_tokens ?? 0,
      cacheWrite1h: split ? split.ephemeral_1h_input_tokens ?? 0 : 0,
      cacheRead: usage.cache_read_input_tokens ?? 0,
      output: usage.output_tokens ?? 0,
    });
  }
  const records = [...byId.values()];
  records.skippedLines = skipped;
  return records;
}

export function collectClaude(projectsDir) {
  const files = listJsonl(projectsDir);
  if (files === null) return { records: [], warnings: [`Claude Code transcripts not found at ${projectsDir}`] };
  const byId = new Map();
  let skipped = 0;
  for (const file of files) {
    const records = parseClaudeTranscript(fs.readFileSync(file, 'utf8'), file);
    skipped += records.skippedLines;
    for (const r of records) if (!byId.has(r.id)) byId.set(r.id, r);
  }
  const warnings = skipped ? [`Claude Code: skipped ${skipped} unreadable transcript line(s)`] : [];
  return { records: [...byId.values()], warnings };
}
