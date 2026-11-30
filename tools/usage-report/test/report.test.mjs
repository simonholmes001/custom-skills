import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { previousWeek, monthToDate } from '../src/week.mjs';
import { costOf } from '../src/cost.mjs';
import { summarise, renderReport } from '../src/report.mjs';
import { osascriptArgs } from '../src/mail.mjs';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
const pricing = JSON.parse(readFileSync(new URL('../pricing.json', import.meta.url), 'utf8'));

test('previous week runs Monday 00:00 to Monday 00:00 local time', () => {
  const { start, end } = previousWeek(new Date(2026, 10, 30, 8, 0)); // Monday 30 Nov 08:00
  assert.deepEqual([start, end], [new Date(2026, 10, 23), new Date(2026, 10, 30)]);
  const late = previousWeek(new Date(2026, 11, 2, 9, 0)); // Wednesday after a sleeping Mac
  assert.deepEqual([late.start, late.end], [new Date(2026, 10, 23), new Date(2026, 10, 30)]);
  const sunday = previousWeek(new Date(2026, 10, 29, 23, 0));
  assert.deepEqual([sunday.start, sunday.end], [new Date(2026, 10, 16), new Date(2026, 10, 23)]);
});

test('month to date covers the month in which the reported week ends', () => {
  const { start, end } = monthToDate(new Date(2026, 10, 30));
  assert.deepEqual([start, end], [new Date(2026, 10, 1), new Date(2026, 10, 30)]);
});

test('cost uses the official per-million prices, including cache writes and reads', () => {
  const r = { model: 'claude-opus-5-5', input: 1e6, cacheWrite5m: 1e6, cacheWrite1h: 1e6, cacheRead: 1e6, output: 1e6 };
  near(costOf(r, pricing), 4 + 5 + 8 + 0.2 + 20);
});

test('cost picks the tier from the size of the prompt', () => {
  const small = { model: 'claude-haiku-5-5', input: 50000, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 };
  const large = { ...small, input: 150000 };
  near(costOf(small, pricing), 0.1 * 0.05);
  near(costOf(large, pricing), 0.5 * 0.15);
});

test('cost matches dated model IDs to their base model and returns null for unknown models', () => {
  const r = { model: 'gpt-5.5-2026-04-23', input: 1e5, cacheRead: 0, output: 1e5 };
  near(costOf(r, pricing), 0.1 * 5 + 0.1 * 30);
  near(costOf({ ...r, input: 3e5 }, pricing), 0.3 * 10 + 0.1 * 45); // over 272K: long-context tier
  assert.equal(costOf({ model: 'mystery-1', input: 5, output: 5 }, pricing), null);
});

const records = [
  { source: 'claude', model: 'claude-opus-5-5', project: 'Voxa', agent: 'main', ts: new Date(2026, 10, 24), input: 1e6, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 },
  { source: 'claude', model: 'claude-haiku-5-5', project: 'Voxa', agent: 'sub', ts: new Date(2026, 10, 25), input: 1000, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 },
  { source: 'claude', model: 'claude-opus-5-5', project: 'Tempo', agent: 'main', ts: new Date(2026, 10, 18), input: 5e5, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 },
  { source: 'codex-cli', model: 'gpt-6-astra', project: 'Waveform_One', ts: new Date(2026, 10, 26), input: 2e5, cacheRead: 0, output: 0 },
  { source: 'codex-review', model: 'gpt-5.5-2026-04-23', repo: 'owner/repo', title: 'feat: a', ts: new Date(2026, 10, 27), input: 2e5, cacheRead: 0, output: 0 },
  { source: 'claude', model: 'mystery-1', project: 'X', agent: 'main', ts: new Date(2026, 10, 27), input: 10, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 },
];

test('summarise totals tokens and estimated cost per source within a window only', () => {
  const s = summarise(records, { start: new Date(2026, 10, 23), end: new Date(2026, 10, 30) }, pricing);
  assert.equal(s.claude.tokens, 1e6 + 1000 + 10);
  near(s.claude.cost, 4 + 0.1 * 0.001);
  assert.equal(s.claude.unpricedTokens, 10);
  assert.deepEqual(s.claude.byAgent, { main: 1e6 + 10, sub: 1000 });
  assert.equal(s.claude.byProject[0].name, 'Voxa');
  near(s.codexCli.cost, 0.2 * 10);
  near(s.codexReview.cost, 0.2 * 5);
  assert.equal(s.codexReview.byProject[0].name, 'owner/repo');
  assert.equal(s.codexReview.count, 1);
});

test('the report states the week, labels estimates, compares weeks and links the authoritative bills', () => {
  const week = { start: new Date(2026, 10, 23), end: new Date(2026, 10, 30) };
  const prev = { start: new Date(2026, 10, 16), end: new Date(2026, 10, 23) };
  const { subject, text } = renderReport({
    week, prev, mtd: { start: new Date(2026, 10, 1), end: week.end }, records, pricing,
    codexLimit: { usedPercent: 38, windowMinutes: 10080, ts: new Date(2026, 10, 26) },
    warnings: ['owner/gone: could not list review runs'],
  });
  assert.match(subject, /Usage report: week of 23 Nov 2026/);
  assert.match(text, /CLAUDE CODE/);
  assert.match(text, /API-equivalent estimate/);
  assert.match(text, /not your bill/i);
  assert.match(text, /Voxa/);
  assert.match(text, /previous week/i);
  assert.match(text, /CODEX PR REVIEWS/);
  assert.match(text, /billed to your OpenAI API account/i);
  assert.match(text, /38% of the 7-day limit/);
  assert.match(text, /no price for: mystery-1/);
  assert.match(text, /owner\/gone: could not list review runs/);
  assert.match(text, /platform\.claude\.com\/docs\/en\/about-claude\/pricing/);
  assert.match(text, /Prices as of 2026-11-30/);
});

test('mail is sent by passing values as arguments, never by building AppleScript from them', () => {
  const { args, script } = osascriptArgs({ to: 'me@example.invalid', subject: 'Usage "report" & co', bodyPath: '/tmp/b.txt' });
  assert.deepEqual(args, ['-', 'Usage "report" & co', 'me@example.invalid', '/tmp/b.txt']);
  assert.doesNotMatch(script, /me@example\.invalid|Usage/);
  assert.match(script, /on run argv/);
  assert.match(script, /send/);
});

test('sendWithAppleMail passes subject, recipient and body file to osascript and reports failures', async () => {
  const { mkdtempSync, writeFileSync, readFileSync, chmodSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { sendWithAppleMail } = await import('../src/mail.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'usage-mail-'));
  const fake = join(dir, 'osascript');
  // Fake osascript: records its arguments, its stdin (the script) and the body file it was given.
  writeFileSync(fake, `#!/bin/sh\nprintf '%s\\n' "$@" > "${dir}/args"\ncat > "${dir}/script"\ncp "$4" "${dir}/body"\n[ "$2" = "fail" ] && { echo "Mail got an error" >&2; exit 1; }\nexit 0\n`);
  chmodSync(fake, 0o755);
  const oldPath = process.env.PATH;
  process.env.PATH = `${dir}:${oldPath}`;
  try {
    await sendWithAppleMail({ to: 'me@example.invalid', subject: 'Weekly "usage"', body: 'Body line 1\nLine 2' });
    assert.deepEqual(readFileSync(join(dir, 'args'), 'utf8').trim().split('\n').slice(0, 3), ['-', 'Weekly "usage"', 'me@example.invalid']);
    assert.match(readFileSync(join(dir, 'script'), 'utf8'), /tell application "Mail"/);
    assert.equal(readFileSync(join(dir, 'body'), 'utf8'), 'Body line 1\nLine 2');
    await assert.rejects(sendWithAppleMail({ to: 'x@example.invalid', subject: 'fail', body: 'b' }), /Apple Mail send failed: Mail got an error/);
  } finally {
    process.env.PATH = oldPath;
    rmSync(dir, { recursive: true, force: true });
  }
});

test('entries with no tokens at all (e.g. model "<synthetic>") are left out of the report', () => {
  const zero = { source: 'claude', model: '<synthetic>', project: 'Voxa', agent: 'main', ts: new Date(2026, 10, 24), input: 0, cacheWrite5m: 0, cacheWrite1h: 0, cacheRead: 0, output: 0 };
  const s = summarise([zero], { start: new Date(2026, 10, 23), end: new Date(2026, 10, 30) }, pricing);
  assert.equal(s.claude.count, 0);
  assert.deepEqual(s.claude.byModel, []);
  assert.deepEqual(s.claude.unpricedModels, []);
});

test('a plan-limit reading from before the reported week is labelled as an older reading', () => {
  const week = { start: new Date(2026, 10, 23), end: new Date(2026, 10, 30) };
  const base = { week, prev: { start: new Date(2026, 10, 16), end: week.start }, mtd: { start: new Date(2026, 10, 1), end: week.end }, records: [], pricing };
  const old = renderReport({ ...base, codexLimit: { usedPercent: 40, windowMinutes: 10080, ts: new Date(2026, 10, 10) } }).text;
  assert.match(old, /no reading this week; last reading 10 Nov 2026: 40% of the 7-day limit used/);
  const none = renderReport({ ...base, codexLimit: undefined }).text;
  assert.match(none, /Plan limit: no reading available/);
});
