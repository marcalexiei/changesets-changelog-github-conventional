#!/usr/bin/env node
import { parseArgs } from 'node:util';

import { runCheck, runFormat } from './commands.ts';
import { describeTypes } from './conventional.ts';

const HELP = `Usage: changesets-changelog-github-conventional <command> [options]

Commands:
  format   Sort the newest version of each CHANGELOG.md into sections; run it after \`changeset version\`
  check    Check that each changeset's summary opens with a conventional type

Options:
  --all         format: every version still under Changesets' Major/Minor/Patch headings
  --cwd <dir>   The directory to run in (default: the current one)
  -h, --help    Show this help`;

async function main(): Promise<number> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      all: { type: 'boolean', default: false },
      cwd: { type: 'string', default: process.cwd() },
      help: { type: 'boolean', short: 'h', default: false },
    },
  });
  const [command] = positionals;

  if (values.help || command === undefined) {
    console.log(HELP);
    return values.help ? 0 : 1;
  }

  if (command === 'format') {
    const formatted = await runFormat({ cwd: values.cwd, all: values.all });
    for (const { file, versions } of formatted) {
      console.log(`Formatted ${file}: ${versions.join(', ')}`);
    }
    if (formatted.length === 0) {
      console.log('No changelog has a version left to format');
    }
    return 0;
  }

  if (command === 'check') {
    const { checked, problems } = await runCheck({ cwd: values.cwd });
    if (checked === 0) {
      console.log('No changeset to check');
      return 0;
    }
    if (problems.length === 0) {
      console.log(`Every changeset opens with a conventional type (${checked} checked)`);
      return 0;
    }
    for (const { file, problem } of problems) {
      console.error(`${file}: ${problem}`);
    }
    console.error(
      `\nOpen the summary with one of these types, as in "feat: summary":\n${describeTypes()}`,
    );
    return 1;
  }

  console.error(`Unknown command "${command}"\n\n${HELP}`);
  return 1;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
