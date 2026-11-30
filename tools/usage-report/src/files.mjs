import fs from 'node:fs';
import path from 'node:path';

// Every *.jsonl file under dir, recursively. Returns null when dir does not exist.
export function listJsonl(dir) {
  if (!fs.existsSync(dir)) return null;
  const out = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.endsWith('.jsonl')) out.push(full);
    }
  };
  walk(dir);
  return out.sort();
}

// Parse JSON lines, counting (not throwing on) malformed ones.
export function jsonLines(text) {
  const items = [];
  let skipped = 0;
  for (const raw of text.split('\n')) {
    if (!raw.trim()) continue;
    try { items.push(JSON.parse(raw)); } catch { skipped += 1; }
  }
  return { items, skipped };
}
