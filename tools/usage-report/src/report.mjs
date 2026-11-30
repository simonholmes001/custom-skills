import { costOf, totalTokens } from './cost.mjs';
import { inWindow } from './week.mjs';

function emptyGroup() {
  return { tokens: 0, cost: 0, unpricedTokens: 0, unpricedModels: new Set(), count: 0, projects: new Map(), models: new Map(), byAgent: { main: 0, sub: 0 } };
}

function add(map, key, tokens, cost) {
  const row = map.get(key) ?? { name: key, tokens: 0, cost: 0 };
  row.tokens += tokens;
  row.cost += cost ?? 0;
  map.set(key, row);
}

const ranked = (map) => [...map.values()].sort((a, b) => b.tokens - a.tokens);

export function summarise(records, window, pricing) {
  const groups = { claude: emptyGroup(), 'codex-cli': emptyGroup(), 'codex-review': emptyGroup() };
  for (const r of records) {
    const g = groups[r.source];
    if (!g || !inWindow(r.ts, window)) continue;
    const tokens = totalTokens(r);
    if (tokens === 0) continue;
    const cost = costOf(r, pricing);
    g.tokens += tokens;
    g.count += 1;
    if (cost === null) { g.unpricedTokens += tokens; g.unpricedModels.add(r.model); } else g.cost += cost;
    add(g.projects, r.source === 'codex-review' ? r.repo : r.project, tokens, cost);
    add(g.models, r.model, tokens, cost);
    if (r.source === 'claude') g.byAgent[r.agent] += tokens;
  }
  const finish = (g) => ({ tokens: g.tokens, cost: g.cost, count: g.count, unpricedTokens: g.unpricedTokens,
    unpricedModels: [...g.unpricedModels].sort(), byProject: ranked(g.projects), byModel: ranked(g.models), byAgent: g.byAgent });
  return { claude: finish(groups.claude), codexCli: finish(groups['codex-cli']), codexReview: finish(groups['codex-review']) };
}

const fmtTokens = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));
const fmtMoney = (n) => `$${n.toFixed(2)}`;
const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const lastDay = (w) => new Date(w.end.getTime() - 1);

function change(current, previous) {
  if (previous === 0) return current === 0 ? 'no change on the previous week' : 'none in the previous week';
  const pct = Math.round(((current - previous) / previous) * 100);
  return `${pct >= 0 ? '+' : ''}${pct}% on the previous week`;
}

function section(title, note, week, prev, mtd, extra = []) {
  const lines = [title, note,
    `  This week: ${fmtTokens(week.tokens)} tokens, ${fmtMoney(week.cost)} (${change(week.tokens, prev.tokens)})`,
    `  Month to date: ${fmtTokens(mtd.tokens)} tokens, ${fmtMoney(mtd.cost)}`, ...extra];
  if (week.byProject.length) {
    lines.push('  By project:');
    for (const p of week.byProject.slice(0, 8)) lines.push(`    - ${p.name}: ${fmtTokens(p.tokens)} tokens, ${fmtMoney(p.cost)}`);
  }
  if (week.byModel.length) {
    lines.push('  By model:');
    for (const m of week.byModel) lines.push(`    - ${m.name}: ${fmtTokens(m.tokens)} tokens, ${fmtMoney(m.cost)}`);
  }
  if (week.unpricedModels.length) {
    lines.push(`  ${fmtTokens(week.unpricedTokens)} tokens not costed, no price for: ${week.unpricedModels.join(', ')}`);
  }
  return lines.join('\n');
}

export function renderReport({ week, prev, mtd, records, pricing, codexLimit, warnings = [] }) {
  const s = { week: summarise(records, week, pricing), prev: summarise(records, prev, pricing), mtd: summarise(records, mtd, pricing) };
  const subject = `Usage report: week of ${fmtDate(week.start)}`;
  const claudeExtra = [`  Main sessions: ${fmtTokens(s.week.claude.byAgent.main)} tokens. Sub-agents and workflow agents: ${fmtTokens(s.week.claude.byAgent.sub)} tokens.`];
  const limitText = (l) => `${l.usedPercent}% of the ${Math.round(l.windowMinutes / 1440)}-day limit used`;
  const codexExtra = !codexLimit
    ? ['  Plan limit: no reading available.']
    : codexLimit.ts >= week.start
      ? [`  Plan limit (latest reading, ${fmtDate(codexLimit.ts)}): ${limitText(codexLimit)}.`]
      : [`  Plan limit: no reading this week; last reading ${fmtDate(codexLimit.ts)}: ${limitText(codexLimit)}.`];
  const reviewExtra = [`  Reviews run: ${s.week.codexReview.count}`];
  const text = [
    subject,
    `${fmtDate(week.start)} to ${fmtDate(lastDay(week))}. Costs are estimates at list price.`,
    '',
    section('CLAUDE CODE', '  Covered by your Claude plan or seat: the dollar figures are an API-equivalent estimate, not your bill.',
      s.week.claude, s.prev.claude, s.mtd.claude, claudeExtra),
    '',
    section('CODEX CLI', '  Covered by your ChatGPT plan: the dollar figures are an API-equivalent estimate, not your bill.',
      s.week.codexCli, s.prev.codexCli, s.mtd.codexCli, codexExtra),
    '',
    section('CODEX PR REVIEWS', '  Billed to your OpenAI API account. Estimated at list price, with all input counted as uncached (the logs do not report cached tokens).',
      s.week.codexReview, s.prev.codexReview, s.mtd.codexReview, reviewExtra),
    '',
    'WARNINGS',
    ...(warnings.length ? warnings.map((w) => `  - ${w}`) : ['  none']),
    '',
    'WHERE TO SEE WHAT YOU ACTUALLY PAY',
    '  - Claude: /usage in Claude Code (plan limits); org analytics spend report on Team or Enterprise.',
    '  - OpenAI API (Codex reviews): the OpenAI platform usage and billing pages.',
    '',
    `Prices as of ${pricing.retrieved}: ${pricing.sources.anthropic} and ${pricing.sources.openai}`,
    'Generated on this Mac by custom-skills/tools/usage-report.',
  ].join('\n');
  return { subject, text };
}
