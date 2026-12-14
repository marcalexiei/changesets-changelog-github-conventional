import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseEnv } from 'node:util';

import { getCommitInfo, getPullRequestInfo } from '@changesets/get-github-info';

import type { EntryRef } from './format.ts';

const GITHUB_ENV = ['GITHUB_REPOSITORY', 'GITHUB_SERVER_URL', 'GITHUB_TOKEN', 'GITHUB_GRAPHQL_URL'];

/** Fills unset GitHub variables from the repo's `.env`, which `@changesets/changelog-github` reads too. */
export async function loadGitHubEnv(rootDir: string): Promise<void> {
  let content: string;
  try {
    content = await readFile(path.join(rootDir, '.env'), 'utf8');
  } catch {
    return;
  }
  const fromFile = parseEnv(content);
  for (const name of GITHUB_ENV) {
    const value = fromFile[name];
    if ((process.env[name] ?? '') === '' && value !== undefined) {
      process.env[name] = value;
    }
  }
}

/** Who opened the PR, or else who wrote the commit: what `@changesets/changelog-github` thanks. */
export function authorFinder(repo: string): (ref: EntryRef) => Promise<Array<string>> {
  return async ({ pr, commit }) => {
    let info: { author?: { markdownLink: string } } | undefined;
    if (pr !== undefined) {
      info = await getPullRequestInfo({ pull: pr, repo });
    } else if (commit !== undefined) {
      info = await getCommitInfo({ commit, repo });
    }
    return info?.author === undefined ? [] : [info.author.markdownLink];
  };
}

/** The repository from the options or, as `@changesets/changelog-github` falls back to, the environment. */
export function resolveRepo(repo: string | undefined): string {
  const resolved = repo ?? process.env['GITHUB_REPOSITORY'];
  if (resolved === undefined || resolved === '') {
    throw new Error(
      'No repository: set `repo` in the changelog options of .changeset/config.json, or GITHUB_REPOSITORY',
    );
  }
  return resolved;
}

export function releaseUrlFor(repo: string): (name: string, version: string) => string {
  const fromEnv = process.env['GITHUB_SERVER_URL'];
  const server = fromEnv === undefined || fromEnv === '' ? 'https://github.com' : fromEnv;
  return (name, version) =>
    `${server}/${repo}/releases/tag/${encodeURIComponent(`${name}@${version}`)}`;
}
