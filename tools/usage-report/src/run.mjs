import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { collectClaude } from './claude.mjs';
import { collectCodex } from './codex-cli.mjs';
import { collectReviews, ghCli } from './codex-reviews.mjs';
import { renderReport } from './report.mjs';
import { sendWithAppleMail } from './mail.mjs';
import { previousWeek, weekBefore, monthToDate, isoDate } from './week.mjs';

const pricing = JSON.parse(fs.readFileSync(new URL('../pricing.json', import.meta.url), 'utf8'));

export const defaultConfigPath = () => path.join(os.homedir(), '.config', 'usage-report', 'config.json');

function readState(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return {}; }
}

export async function runReport({ config, now = new Date(), send = false, force = false, deps = {} }) {
  const gh = deps.gh ?? ghCli;
  const sendMail = deps.sendMail ?? sendWithAppleMail;
  if (send && !config.to) throw new Error('No recipient configured. Run scripts/install-usage-report.sh --to <address> first.');

  const week = previousWeek(now);
  const prev = weekBefore(week);
  const mtd = monthToDate(week.end);
  const weekKey = isoDate(week.start);
  const stateFile = config.stateFile ?? path.join(os.homedir(), '.config', 'usage-report', 'state.json');
  if (send && !force && readState(stateFile).lastSentWeek === weekKey) return { status: 'already-sent', week: weekKey };

  const home = os.homedir();
  const claude = collectClaude(config.claudeProjectsDir ?? path.join(home, '.claude', 'projects'));
  const codex = collectCodex(config.codexSessionsDir ?? path.join(home, '.codex', 'sessions'));
  const earliest = new Date(Math.min(prev.start.getTime(), mtd.start.getTime()));
  const cacheFile = config.reviewCacheFile ?? path.join(os.homedir(), '.config', 'usage-report', 'review-cache.json');
  const cache = new Map(Object.entries(readState(cacheFile)));
  const reviews = await collectReviews(config.repos ?? [], earliest, week.end, gh, cache);
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(Object.fromEntries(cache)), { mode: 0o600 });
  fs.chmodSync(cacheFile, 0o600); // mode above applies only to newly created files
  const codexLimit = codex.limits.filter((l) => l.ts < week.end).sort((a, b) => a.ts - b.ts).at(-1);

  const { subject, text } = renderReport({
    week, prev, mtd, pricing, codexLimit,
    records: [...claude.records, ...codex.records, ...reviews.records],
    warnings: [...claude.warnings, ...codex.warnings, ...reviews.warnings],
  });
  if (!send) return { status: 'printed', subject, text };

  await sendMail({ to: config.to, subject, body: text });
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify({ lastSentWeek: weekKey }), { mode: 0o600 });
  fs.chmodSync(stateFile, 0o600);
  return { status: 'sent', subject, week: weekKey };
}
