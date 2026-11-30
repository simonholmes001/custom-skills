#!/usr/bin/env node
// Weekly token and cost report for Claude Code, Codex CLI and Codex PR reviews.
//   node tools/usage-report/bin/usage-report.mjs            print last week's report
//   node tools/usage-report/bin/usage-report.mjs --send     email it (once per week)
//   ... --send --force                                       email it again
//   ... --config <path>                                      use another config file
import fs from 'node:fs';
import { runReport, defaultConfigPath } from '../src/run.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const configIndex = args.indexOf('--config');
if (configIndex >= 0 && (!args[configIndex + 1] || args[configIndex + 1].startsWith('-'))) {
  console.error('usage-report: --config needs a file path');
  process.exit(2);
}
const configPath = configIndex >= 0 ? args[configIndex + 1] : defaultConfigPath();

let config = {};
try {
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (error) {
  if (flag('--send')) {
    console.error(`Cannot read ${configPath}: ${error.message}. Run scripts/install-usage-report.sh --to <address> first.`);
    process.exit(2);
  }
}

try {
  const result = await runReport({ config, send: flag('--send'), force: flag('--force') });
  if (result.status === 'printed') console.log(result.text);
  else console.log(`${new Date().toISOString()} usage-report: ${result.status} (week of ${result.week})`);
} catch (error) {
  console.error(`${new Date().toISOString()} usage-report: ERROR: ${error.message}`);
  process.exit(1);
}
