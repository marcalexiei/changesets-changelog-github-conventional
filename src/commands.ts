import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { getPackages } from '@manypkg/get-packages';

import { checkSummary } from './conventional.ts';
import { formatChangelog } from './format.ts';
import type { FormatResult } from './format.ts';
import { authorFinder, loadGitHubEnv, releaseUrlFor, resolveRepo } from './github.ts';
import { parseOptions } from './options.ts';

export interface Formatted {
  file: string;
  versions: Array<string>;
}

/** Output paths read the same on every platform. */
function toPosix(file: string): string {
  return file.split(path.sep).join('/');
}

async function changesetDir(
  cwd: string,
): Promise<{ rootDir: string; dir: string; names: Array<string> }> {
  const { rootDir } = await getPackages(cwd);
  const dir = path.join(rootDir, '.changeset');
  try {
    return { rootDir, dir, names: await readdir(dir) };
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error(`No .changeset directory in ${rootDir}: run \`changeset init\` first`, {
        cause: error,
      });
    }
    throw error;
  }
}

/** A package's changelog, or `null` for a package without one. */
async function readChangelog(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8');
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

/** Formats every package's CHANGELOG.md, writing none until all are formatted. */
export async function runFormat({
  cwd,
  all,
}: {
  cwd: string;
  all: boolean;
}): Promise<Array<Formatted>> {
  const { rootDir, dir } = await changesetDir(cwd);
  const { packages, rootPackage } = await getPackages(rootDir);
  await loadGitHubEnv(rootDir);
  const configText = await readFile(path.join(dir, 'config.json'), 'utf8');
  const { changelog } = JSON.parse(configText) as { changelog?: unknown };
  const options = parseOptions(Array.isArray(changelog) ? changelog[1] : undefined);
  const repo = resolveRepo(options.repo);
  const formatOptions = {
    sections: options.sections,
    all,
    releaseUrl: releaseUrlFor(repo),
    // Only old versions can lack an author; a new one gets it from changelog-github.
    findAuthors: all ? authorFinder(repo) : undefined,
  };

  const dirs = new Set([
    ...(rootPackage ? [rootPackage.dir] : []),
    ...packages.map((pkg) => pkg.dir),
  ]);
  const results = await Promise.all(
    [...dirs].map(async (pkgDir) => {
      const file = path.join(pkgDir, 'CHANGELOG.md');
      const text = await readChangelog(file);
      return text === null ? null : { file, ...(await formatChangelog(text, formatOptions)) };
    }),
  );

  const changed = results.filter(
    (result): result is FormatResult & { file: string } =>
      result !== null && result.versions.length > 0,
  );
  await Promise.all(changed.map(async ({ file, text }) => writeFile(file, text)));
  return changed.map(({ file, versions }) => ({
    file: toPosix(path.relative(rootDir, file)),
    versions,
  }));
}

interface Problem {
  file: string;
  problem: string;
}

export interface CheckResult {
  checked: number;
  problems: Array<Problem>;
}

const FRONT_MATTER = /^---\r?\n(?:[\s\S]*?\r?\n)?---(?:\r?\n|$)(?<summary>[\s\S]*)$/u;

/** Checks that each pending changeset's summary opens with a conventional type. */
export async function runCheck({ cwd }: { cwd: string }): Promise<CheckResult> {
  const { dir, names } = await changesetDir(cwd);
  const files = names.filter((name) => name.endsWith('.md') && name !== 'README.md').toSorted();
  const problems = await Promise.all(
    files.map(async (name) => {
      const file = `.changeset/${name}`;
      const content = await readFile(path.join(dir, name), 'utf8');
      const summary = FRONT_MATTER.exec(content)?.groups?.['summary'];
      if (summary === undefined) {
        return { file, problem: 'no front matter, so not a changeset' };
      }
      // An empty changeset, from `changeset --empty`, has nothing to sort.
      const first = summary.trim().split('\n')[0]?.trim() ?? '';
      const problem = first === '' ? undefined : checkSummary(first);
      return problem === undefined ? undefined : { file, problem };
    }),
  );
  return {
    checked: files.length,
    problems: problems.filter((problem) => problem !== undefined),
  };
}
