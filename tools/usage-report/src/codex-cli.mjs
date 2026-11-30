import fs from 'node:fs';
import { listJsonl, jsonLines } from './files.mjs';
import { projectName } from './claude.mjs';

// One record per model response, from `token_usage_record` entries (the per-turn
// `token_count` events carry the same numbers, so only one of the two is counted).
// OpenAI reports cached input inside input_tokens; it is split out here.
export function parseCodexSession(text) {
  const { items, skipped } = jsonLines(text);
  let project = '(unknown)';
  let model = '(unknown)';
  const byId = new Map();
  const limits = [];
  for (const o of items) {
    const p = o?.payload ?? {};
    if (o.type === 'session_meta' && p.cwd) project = projectName(p.cwd);
    if (o.type === 'turn_context') {
      if (p.model) model = p.model;
      if (p.cwd) project = projectName(p.cwd);
    }
    if (o.type === 'token_usage_record' && p.response_id && p.usage && !byId.has(p.response_id)) {
      const cached = p.usage.cached_input_tokens ?? 0;
      byId.set(p.response_id, {
        source: 'codex-cli', id: p.response_id, ts: new Date(o.timestamp), model, project,
        input: Math.max(0, (p.usage.input_tokens ?? 0) - cached), cacheRead: cached, output: p.usage.output_tokens ?? 0,
      });
    }
    const primary = o.type === 'event_msg' && p.type === 'token_count' ? p.rate_limits?.primary : null;
    if (primary && typeof primary.used_percent === 'number') {
      limits.push({ ts: new Date(o.timestamp), usedPercent: primary.used_percent, windowMinutes: primary.window_minutes });
    }
  }
  return { records: [...byId.values()], limits, skipped };
}

export function collectCodex(sessionsDir) {
  const files = listJsonl(sessionsDir);
  if (files === null) return { records: [], limits: [], warnings: [`Codex sessions not found at ${sessionsDir}`] };
  const byId = new Map();
  const limits = [];
  let skipped = 0;
  for (const file of files) {
    const parsed = parseCodexSession(fs.readFileSync(file, 'utf8'));
    skipped += parsed.skipped;
    limits.push(...parsed.limits);
    for (const r of parsed.records) if (!byId.has(r.id)) byId.set(r.id, r);
  }
  const warnings = skipped ? [`Codex CLI: skipped ${skipped} unreadable session line(s)`] : [];
  return { records: [...byId.values()], limits, warnings };
}
