import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseClaudeTranscript, collectClaude, projectName } from '../src/claude.mjs';
import { parseCodexSession, collectCodex } from '../src/codex-cli.mjs';
import { parseReviewLog, collectReviews } from '../src/codex-reviews.mjs';

const line = (o) => JSON.stringify(o);

function claudeReply({ id, ts = '2026-11-25T10:00:00Z', model = 'claude-opus-5-5', cwd = '/p/Voxa', sidechain = false, usage }) {
  return line({
    type: 'assistant', timestamp: ts, cwd, isSidechain: sidechain, requestId: `req_${id}`,
    message: { id, model, usage: usage ?? {
      input_tokens: 10, cache_creation_input_tokens: 300, cache_read_input_tokens: 1000, output_tokens: 50,
      cache_creation: { ephemeral_5m_input_tokens: 100, ephemeral_1h_input_tokens: 200 },
    } },
  });
}

test('Claude: one reply written as several lines is counted once', () => {
  const text = [claudeReply({ id: 'msg_1' }), claudeReply({ id: 'msg_1' }), claudeReply({ id: 'msg_1' }),
    line({ type: 'user', timestamp: '2026-11-25T10:00:00Z', message: { content: 'hi' } })].join('\n');
  const records = parseClaudeTranscript(text, '/x/session.jsonl');
  assert.equal(records.length, 1);
  assert.deepEqual(
    { input: records[0].input, w5: records[0].cacheWrite5m, w1: records[0].cacheWrite1h, read: records[0].cacheRead, out: records[0].output },
    { input: 10, w5: 100, w1: 200, read: 1000, out: 50 });
  assert.equal(records[0].agent, 'main');
  assert.equal(records[0].project, 'Voxa');
  assert.equal(records[0].ts.toISOString(), '2026-11-25T10:00:00.000Z');
});

test('Claude: cache writes without a 5m/1h split count as 5-minute writes', () => {
  const text = claudeReply({ id: 'msg_2', usage: { input_tokens: 1, cache_creation_input_tokens: 70, cache_read_input_tokens: 0, output_tokens: 2 } });
  const [r] = parseClaudeTranscript(text, '/x/s.jsonl');
  assert.equal(r.cacheWrite5m, 70);
  assert.equal(r.cacheWrite1h, 0);
});

test('Claude: sub-agent transcripts and sidechain lines are labelled as sub-agents', () => {
  const [a] = parseClaudeTranscript(claudeReply({ id: 'msg_3' }), '/x/abc/subagents/agent-1.jsonl');
  const [b] = parseClaudeTranscript(claudeReply({ id: 'msg_4', sidechain: true }), '/x/s.jsonl');
  assert.equal(a.agent, 'sub');
  assert.equal(b.agent, 'sub');
});

test('Claude: malformed lines are skipped and counted, not fatal', () => {
  const records = parseClaudeTranscript(`not json\n${claudeReply({ id: 'msg_5' })}\n{"broken":`, '/x/s.jsonl');
  assert.equal(records.length, 1);
  assert.equal(records.skippedLines, 2);
});

test('project names collapse worktree paths to the repository', () => {
  assert.equal(projectName('/Users/a/Projects/Applications/Voxa'), 'Voxa');
  assert.equal(projectName('/Users/a/Projects/Applications/Voxa/.worktrees/feat-x'), 'Voxa');
  assert.equal(projectName('/Users/a/Projects/Applications/skills-worktrees/usage-report'), 'skills');
  assert.equal(projectName(undefined), '(unknown)');
});

test('Claude: collectClaude reads every transcript, including sub-agents, and de-duplicates across files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'usage-claude-'));
  try {
    mkdirSync(join(dir, 'proj', 'sess', 'subagents'), { recursive: true });
    writeFileSync(join(dir, 'proj', 'sess.jsonl'), [claudeReply({ id: 'm1' }), claudeReply({ id: 'm2' })].join('\n'));
    writeFileSync(join(dir, 'proj', 'sess', 'subagents', 'agent-a.jsonl'), [claudeReply({ id: 'm3' }), claudeReply({ id: 'm1' })].join('\n'));
    writeFileSync(join(dir, 'proj', 'notes.md'), 'ignored');
    const { records, warnings } = collectClaude(dir);
    assert.deepEqual(records.map((r) => r.id).sort(), ['m1', 'm2', 'm3']);
    assert.deepEqual(warnings, []);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('Claude: a missing projects directory is a warning, not a crash', () => {
  const { records, warnings } = collectClaude('/definitely/not/here');
  assert.deepEqual(records, []);
  assert.match(warnings[0], /not found/);
});

function codexSession() {
  return [
    line({ timestamp: '2026-11-25T09:00:00Z', type: 'session_meta', payload: { cwd: '/p/Waveform_One' } }),
    line({ timestamp: '2026-11-25T09:00:01Z', type: 'turn_context', payload: { model: 'gpt-6-astra', cwd: '/p/Waveform_One' } }),
    line({ timestamp: '2026-11-25T09:01:00Z', type: 'token_usage_record', payload: { response_id: 'r1', usage: { input_tokens: 1000, cached_input_tokens: 600, output_tokens: 40, reasoning_output_tokens: 10, total_tokens: 1040 } } }),
    line({ timestamp: '2026-11-25T09:01:00Z', type: 'event_msg', payload: { type: 'token_count', info: { last_token_usage: { input_tokens: 1000, cached_input_tokens: 600, output_tokens: 40, total_tokens: 1040 } },
      rate_limits: { primary: { used_percent: 38, window_minutes: 10080 } } } }),
    line({ timestamp: '2026-11-25T09:02:00Z', type: 'token_usage_record', payload: { response_id: 'r1', usage: { input_tokens: 1000, cached_input_tokens: 600, output_tokens: 40, total_tokens: 1040 } } }),
    line({ timestamp: '2026-11-25T09:03:00Z', type: 'token_usage_record', payload: { response_id: 'r2', usage: { input_tokens: 50, cached_input_tokens: 0, output_tokens: 5, total_tokens: 55 } } }),
  ].join('\n');
}

test('Codex CLI: each response is counted once, with cached input separated from new input', () => {
  const { records, limits } = parseCodexSession(codexSession());
  assert.equal(records.length, 2);
  const r1 = records.find((r) => r.id === 'r1');
  assert.deepEqual({ input: r1.input, cached: r1.cacheRead, out: r1.output, model: r1.model, project: r1.project },
    { input: 400, cached: 600, out: 40, model: 'gpt-6-astra', project: 'Waveform_One' });
  assert.deepEqual(limits, [{ ts: new Date('2026-11-25T09:01:00Z'), usedPercent: 38, windowMinutes: 10080 }]);
});

test('Codex CLI: collectCodex walks the dated folders', () => {
  const dir = mkdtempSync(join(tmpdir(), 'usage-codex-'));
  try {
    mkdirSync(join(dir, '2026', '11', '25'), { recursive: true });
    writeFileSync(join(dir, '2026', '11', '25', 'rollout-a.jsonl'), codexSession());
    const { records, limits } = collectCodex(dir);
    assert.equal(records.length, 2);
    assert.equal(limits.length, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

const reviewLog = [
  'Codex Review\tReview exact PR head (fail closed)\t2026-11-29T20:01:04.29Z   CODEX_REVIEW_MODEL: gpt-5.5',
  'Codex Review\tReview exact PR head (fail closed)\t2026-11-29T20:01:31.97Z - model=gpt-5.5-2026-04-23',
  'Codex Review\tReview exact PR head (fail closed)\t2026-11-29T20:01:31.97Z - prompt_tokens=3940',
  'Codex Review\tReview exact PR head (fail closed)\t2026-11-29T20:01:31.97Z - completion_tokens=1683',
  'Codex Review\tReview exact PR head (fail closed)\t2026-11-29T20:01:31.97Z - reasoning_tokens=1395',
].join('\n');

test('Codex reviews: token counts and model are read from the run log', () => {
  assert.deepEqual(parseReviewLog(reviewLog), { model: 'gpt-5.5-2026-04-23', input: 3940, output: 1683 });
  assert.equal(parseReviewLog('no usage here'), null);
});

test('Codex reviews: collectReviews lists runs in the window and reads each log', async () => {
  const calls = [];
  const gh = async (args) => {
    calls.push(args.join(' '));
    if (args[0] === 'run' && args[1] === 'list') {
      return JSON.stringify([
        { databaseId: 11, createdAt: '2026-11-25T10:00:00Z', displayTitle: 'feat: a', headBranch: 'feat/a' },
        { databaseId: 12, createdAt: '2026-11-26T10:00:00Z', displayTitle: 'fix: b', headBranch: 'fix/b' },
      ]);
    }
    if (args[2] === '11') return reviewLog;
    if (args[2] === '12') return 'skipped: no usage lines';
    throw new Error('unexpected');
  };
  const start = new Date('2026-11-24T00:00:00Z');
  const end = new Date('2026-12-01T00:00:00Z');
  const { records, warnings } = await collectReviews(['owner/repo'], start, end, gh);
  assert.equal(records.length, 1);
  assert.deepEqual({ repo: records[0].repo, input: records[0].input, output: records[0].output, title: records[0].title },
    { repo: 'owner/repo', input: 3940, output: 1683, title: 'feat: a' });
  assert.match(calls[0], /--workflow Codex PR Review/);
  assert.match(calls[0], /--created 2026-11-24\.\.2026-11-30/);
  assert.deepEqual(warnings, ['owner/repo: 1 review run(s) without usage lines (e.g. failed before the API call)']);
});

test('Codex reviews: a repository that cannot be read becomes a warning', async () => {
  const gh = async () => { throw new Error('HTTP 404'); };
  const { records, warnings } = await collectReviews(['owner/gone'], new Date(), new Date(), gh);
  assert.deepEqual(records, []);
  assert.match(warnings[0], /owner\/gone: could not list review runs/);
});

test('Codex reviews: finished runs are cached so each log is downloaded only once', async () => {
  let views = 0;
  const gh = async (args) => {
    if (args[1] === 'list') {
      return JSON.stringify([
        { databaseId: 21, createdAt: '2026-11-25T10:00:00Z', displayTitle: 'a', headBranch: 'a', status: 'completed' },
        { databaseId: 22, createdAt: '2026-11-25T11:00:00Z', displayTitle: 'b', headBranch: 'b', status: 'completed' },
        { databaseId: 23, createdAt: '2026-11-25T12:00:00Z', displayTitle: 'c', headBranch: 'c', status: 'in_progress' },
      ]);
    }
    views += 1;
    return args[2] === '22' ? 'no usage' : reviewLog;
  };
  const cache = new Map();
  const window = [new Date('2026-11-24T00:00:00Z'), new Date('2026-12-01T00:00:00Z')];
  const first = await collectReviews(['o/r'], ...window, gh, cache);
  assert.equal(views, 3);
  assert.equal(first.records.length, 2);
  const second = await collectReviews(['o/r'], ...window, gh, cache);
  assert.equal(views, 4, 'only the unfinished run is fetched again');
  assert.equal(second.records.length, 2);
  assert.deepEqual([...cache.keys()].sort(), ['o/r#21', 'o/r#22']);
});

test('Codex reviews: a failed log download is reported and retried next time, not cached as "no usage"', async () => {
  let attempt = 0;
  const gh = async (args) => {
    if (args[1] === 'list') return JSON.stringify([{ databaseId: 31, createdAt: '2026-11-25T10:00:00Z', displayTitle: 'a', headBranch: 'a', status: 'completed' }]);
    attempt += 1;
    if (attempt === 1) throw new Error('HTTP 502');
    return reviewLog;
  };
  const cache = new Map();
  const window = [new Date('2026-11-24T00:00:00Z'), new Date('2026-12-01T00:00:00Z')];
  const first = await collectReviews(['o/r'], ...window, gh, cache);
  assert.equal(first.records.length, 0);
  assert.deepEqual(first.warnings, ['o/r: could not download 1 review log(s); they will be retried next time (HTTP 502)']);
  assert.equal(cache.has('o/r#31'), false);
  const second = await collectReviews(['o/r'], ...window, gh, cache);
  assert.equal(second.records.length, 1);
  assert.deepEqual(second.warnings, []);
});

test('Codex reviews: hitting the 1,000-run listing limit is reported', async () => {
  const runs = Array.from({ length: 1000 }, (_, i) => ({ databaseId: i, createdAt: '2026-11-25T10:00:00Z', displayTitle: 't', headBranch: 'b', status: 'completed' }));
  const gh = async (args) => (args[1] === 'list' ? JSON.stringify(runs) : reviewLog);
  const { warnings } = await collectReviews(['o/big'], new Date('2026-11-24T00:00:00Z'), new Date('2026-12-01T00:00:00Z'), gh);
  assert.ok(warnings.includes('o/big: 1000 runs listed, the maximum; older runs in the period may be missing'));
});
