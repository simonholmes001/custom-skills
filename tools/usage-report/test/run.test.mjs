import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runReport } from '../src/run.mjs';

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'usage-run-'));
  mkdirSync(join(dir, 'claude', 'proj'), { recursive: true });
  writeFileSync(join(dir, 'claude', 'proj', 's.jsonl'), JSON.stringify({
    type: 'assistant', timestamp: new Date(2026, 10, 25, 10).toISOString(), cwd: '/p/Voxa', requestId: 'r',
    message: { id: 'm1', model: 'claude-opus-5-5', usage: { input_tokens: 1000, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 100 } },
  }));
  mkdirSync(join(dir, 'codex'), { recursive: true });
  const config = {
    to: 'me@example.invalid', repos: ['owner/repo'],
    claudeProjectsDir: join(dir, 'claude'), codexSessionsDir: join(dir, 'codex'),
    stateFile: join(dir, 'state.json'), reviewCacheFile: join(dir, 'review-cache.json'),
  };
  return { dir, config };
}

const gh = async (args) => (args[1] === 'list' ? '[]' : '');
const now = new Date(2026, 10, 30, 8, 0);

test('dry run returns the report without sending or recording state', async () => {
  const { dir, config } = fixture();
  try {
    const sent = [];
    const result = await runReport({ config, now, send: false, deps: { gh, sendMail: async (m) => sent.push(m) } });
    assert.equal(result.status, 'printed');
    assert.match(result.text, /Voxa/);
    assert.equal(sent.length, 0);
    assert.equal(existsSync(config.stateFile), false);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('send mails the report to the configured address and records the week', async () => {
  const { dir, config } = fixture();
  try {
    const sent = [];
    const result = await runReport({ config, now, send: true, deps: { gh, sendMail: async (m) => sent.push(m) } });
    assert.equal(result.status, 'sent');
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, 'me@example.invalid');
    assert.match(sent[0].subject, /week of 23 Nov 2026/);
    assert.deepEqual(JSON.parse(readFileSync(config.stateFile, 'utf8')), { lastSentWeek: '2026-11-23' });
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a week already sent is not sent again unless forced (e.g. the Mac woke up twice)', async () => {
  const { dir, config } = fixture();
  try {
    writeFileSync(config.stateFile, JSON.stringify({ lastSentWeek: '2026-11-23' }));
    const sent = [];
    const deps = { gh, sendMail: async (m) => sent.push(m) };
    assert.equal((await runReport({ config, now, send: true, deps })).status, 'already-sent');
    assert.equal(sent.length, 0);
    assert.equal((await runReport({ config, now, send: true, force: true, deps })).status, 'sent');
    assert.equal(sent.length, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a failed send is reported as an error and the week is not recorded', async () => {
  const { dir, config } = fixture();
  try {
    const deps = { gh, sendMail: async () => { throw new Error('Mail is not set up'); } };
    await assert.rejects(runReport({ config, now, send: true, deps }), /Mail is not set up/);
    assert.equal(existsSync(config.stateFile), false);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a config without a recipient is rejected with a setup hint', async () => {
  await assert.rejects(runReport({ config: { repos: [] }, now, send: true, deps: { gh, sendMail: async () => {} } }),
    /no recipient.*install-usage-report\.sh/i);
});

test('the command line rejects --config without a path', async () => {
  const { spawnSync } = await import('node:child_process');
  const bin = new URL('../bin/usage-report.mjs', import.meta.url).pathname;
  for (const args of [['--config'], ['--config', '--send']]) {
    const result = spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 2, `exit code for ${args.join(' ')}`);
    assert.match(result.stderr, /--config needs a file path/);
  }
});

test('state and review-cache files are made private again when they already exist', async () => {
  const { chmodSync, statSync } = await import('node:fs');
  const { dir, config } = fixture();
  try {
    writeFileSync(config.stateFile, '{}');
    writeFileSync(config.reviewCacheFile, '{}');
    chmodSync(config.stateFile, 0o644);
    chmodSync(config.reviewCacheFile, 0o644);
    await runReport({ config, now, send: true, deps: { gh, sendMail: async () => {} } });
    assert.equal(statSync(config.stateFile).mode & 0o777, 0o600);
    assert.equal(statSync(config.reviewCacheFile).mode & 0o777, 0o600);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
