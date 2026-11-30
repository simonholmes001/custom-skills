import { execFile } from 'node:child_process';

// Token counts that the Codex PR Review script prints in its GitHub Actions log.
export function parseReviewLog(text) {
  const prompt = text.match(/\bprompt_tokens=(\d+)/);
  const completion = text.match(/\bcompletion_tokens=(\d+)/);
  if (!prompt || !completion) return null;
  const model = text.match(/\bmodel=(\S+)/);
  return { model: model ? model[1] : '(unknown)', input: Number(prompt[1]), output: Number(completion[1]) };
}

export const ghCli = (args) => new Promise((resolve, reject) => {
  execFile('gh', args, { maxBuffer: 64 * 1024 * 1024 }, (error, stdout, stderr) => {
    if (error) reject(new Error((stderr || error.message).trim()));
    else resolve(stdout);
  });
});

const utcDate = (d) => d.toISOString().slice(0, 10);

async function mapLimited(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

// Codex PR Review runs created in [start, end) for each repository.
// `cache` maps "owner/repo#runId" to the parsed usage (or null) of finished runs,
// so each run's log is downloaded only once across weekly reports.
export async function collectReviews(repos, start, end, gh = ghCli, cache = new Map()) {
  const records = [];
  const warnings = [];
  const created = `${utcDate(start)}..${utcDate(new Date(end.getTime() - 1))}`;
  for (const repo of repos) {
    let runs;
    try {
      runs = JSON.parse(await gh(['run', 'list', '-R', repo, '--workflow', 'Codex PR Review', '--created', created,
        '--limit', '1000', '--json', 'databaseId,createdAt,displayTitle,headBranch,status']));
    } catch (error) {
      warnings.push(`${repo}: could not list review runs (${error.message})`);
      continue;
    }
    if (runs.length >= 1000) warnings.push(`${repo}: ${runs.length} runs listed, the maximum; older runs in the period may be missing`);
    const inWindow = runs.filter((run) => { const ts = new Date(run.createdAt); return ts >= start && ts < end; });
    const usages = await mapLimited(inWindow, 8, async (run) => {
      const key = `${repo}#${run.databaseId}`;
      if (cache.has(key)) return cache.get(key);
      let log;
      try { log = await gh(['run', 'view', String(run.databaseId), '-R', repo, '--log']); } catch (error) {
        return { fetchError: error.message }; // not cached: retried on the next report
      }
      const usage = parseReviewLog(log);
      if (run.status === undefined || run.status === 'completed') cache.set(key, usage);
      return usage;
    });
    let withoutUsage = 0;
    const fetchErrors = [];
    inWindow.forEach((run, i) => {
      const usage = usages[i];
      if (usage?.fetchError) { fetchErrors.push(usage.fetchError); return; }
      if (!usage) { withoutUsage += 1; return; }
      records.push({ source: 'codex-review', id: `${repo}#${run.databaseId}`, ts: new Date(run.createdAt), repo, title: run.displayTitle,
        branch: run.headBranch, model: usage.model, input: usage.input, cacheRead: 0, output: usage.output });
    });
    if (fetchErrors.length) warnings.push(`${repo}: could not download ${fetchErrors.length} review log(s); they will be retried next time (${fetchErrors[0]})`);
    if (withoutUsage) warnings.push(`${repo}: ${withoutUsage} review run(s) without usage lines (e.g. failed before the API call)`);
  }
  return { records, warnings };
}
