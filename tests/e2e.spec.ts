import { execFile } from 'node:child_process';
import type { ExecException, ExecFileOptions } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CHANGESET = fileURLToPath(import.meta.resolve('@changesets/cli/bin.js'));
const BIN = path.join(ROOT, 'dist/bin.mjs');
const GITHUB = 'https://github.com';
const REPO = 'owner/repo';

interface Output {
  stdout: string;
  stderr: string;
}

class RunError extends Error {
  override readonly name = 'RunError';
  readonly code: number;
  readonly stdout: string;
  readonly stderr: string;

  constructor(cause: ExecException, stdout: string, stderr: string) {
    super(cause.message, { cause });
    this.code = typeof cause.code === 'number' ? cause.code : -1;
    this.stdout = stdout;
    this.stderr = stderr;
  }
}

/** Runs a command, rejecting with its output when it fails. */
async function run(file: string, args: Array<string>, options: ExecFileOptions): Promise<Output> {
  return new Promise((resolve, reject) => {
    execFile(file, args, { ...options, encoding: 'utf8' }, (error, stdout, stderr) => {
      if (error === null) {
        resolve({ stdout, stderr });
      } else {
        reject(new RunError(error, stdout, stderr));
      }
    });
  });
}

async function fail(
  file: string,
  args: Array<string>,
  options: ExecFileOptions,
): Promise<RunError> {
  try {
    await run(file, args, options);
  } catch (error) {
    if (error instanceof RunError) {
      return error;
    }
    throw error;
  }
  throw new Error(`${file} ${args.join(' ')} succeeded`);
}

interface Change {
  file: string;
  content: string;
  /** What GitHub knows of the commit that adds it. */
  pr?: number;
  author: string;
}

const CHANGES: Array<Change> = [
  {
    file: 'feat-a.md',
    content: '---\n"core": minor\n---\n\nfeat: add a thing\n',
    pr: 1,
    author: 'ana',
  },
  {
    file: 'fix-a.md',
    content: '---\n"core": patch\n---\n\nfix!: reject bad input\n\nValidate it first.\n',
    author: 'bo',
  },
  {
    file: 'docs-a.md',
    content: '---\n"core": patch\n_:\n  pr: 3\n  author: cy\n---\n\ndocs: explain it\n',
    author: 'dee',
  },
];

const person = (login: string): object => ({ login, url: `${GITHUB}/${login}` });

/** What GitHub's GraphQL API answers get-github-info's query with. */
function answer(query: string, commits: Map<string, Change>): object {
  const repo: Record<string, object> = {};
  for (const { groups } of query.matchAll(/commit__(?<sha>\w+):/gu)) {
    const sha = groups?.['sha'] ?? '';
    const change = commits.get(sha);
    const pulls =
      change?.pr === undefined
        ? []
        : [
            {
              number: change.pr,
              url: `${GITHUB}/${REPO}/pull/${change.pr}`,
              mergedAt: '2026-01-01T00:00:00Z',
              author: person(change.author),
            },
          ];
    repo[`commit__${sha}`] = {
      commitUrl: `${GITHUB}/${REPO}/commit/${sha}`,
      associatedPullRequests: { nodes: pulls },
      author: { user: person(change?.author ?? 'nobody') },
    };
  }
  for (const { groups } of query.matchAll(/pull__(?<pull>\d+):/gu)) {
    const pull = groups?.['pull'] ?? '';
    repo[`pull__${pull}`] = {
      url: `${GITHUB}/${REPO}/pull/${pull}`,
      author: person('dee'),
      mergeCommit: { commitUrl: `${GITHUB}/${REPO}/commit/abcdef0`, abbreviatedOid: 'abcdef0' },
    };
  }
  return { data: { repo__0: repo } };
}

/** A local stand-in for GitHub's GraphQL API, which get-github-info reads `GITHUB_GRAPHQL_URL` for. */
async function fakeGitHub(
  commits: Map<string, Change>,
): Promise<{ url: string; close: () => void }> {
  const server = createServer((request, response) => {
    let body = '';
    request.on('data', (chunk: Buffer) => {
      body += chunk.toString();
    });
    request.on('end', () => {
      const { query } = JSON.parse(body) as { query: string };
      response.setHeader('content-type', 'application/json');
      response.end(JSON.stringify(answer(query, commits)));
    });
  });
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${port}/graphql`,
    close: (): void => {
      server.close();
    },
  };
}

/** The environment without GitHub's variables, which CI sets, plus `extra`. */
function envWith(extra: Record<string, string> = {}): NodeJS.ProcessEnv {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !name.startsWith('GITHUB_')),
  );
  return { ...env, ...extra };
}

async function git(cwd: string, ...args: Array<string>): Promise<string> {
  const { stdout } = await run(
    'git',
    ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', ...args],
    { cwd },
  );
  return stdout.trim();
}

async function write(file: string, content: string): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

async function read(file: string): Promise<string> {
  return readFile(file, 'utf8');
}

const dirs: Array<string> = [];

/** A pnpm workspace where `app` pins `core`, each changeset committed on its own. */
async function makeRepo(
  changelogOptions: object,
): Promise<{ dir: string; commits: Map<string, Change> }> {
  const dir = await mkdtemp(path.join(tmpdir(), 'cc-github-conventional-'));
  dirs.push(dir);
  await write(path.join(dir, 'package.json'), JSON.stringify({ name: 'root', private: true }));
  await write(path.join(dir, 'pnpm-workspace.yaml'), 'packages:\n  - packages/*\n');
  await write(
    path.join(dir, 'packages/core/package.json'),
    JSON.stringify({ name: 'core', version: '1.0.0' }),
  );
  await write(
    path.join(dir, 'packages/app/package.json'),
    JSON.stringify({ name: 'app', version: '1.0.0', dependencies: { core: '1.0.0' } }),
  );
  await write(
    path.join(dir, '.changeset/config.json'),
    JSON.stringify({
      // A URL: Changesets resolves the specifier as one, so a Windows path reads as scheme `d:`.
      changelog: [pathToFileURL(path.join(ROOT, 'dist/index.mjs')).href, changelogOptions],
      commit: false,
      access: 'public',
      baseBranch: 'main',
      updateInternalDependencies: 'patch',
    }),
  );
  await git(dir, 'init', '-q', '-b', 'main');
  await git(dir, 'add', '.');
  await git(dir, 'commit', '-q', '-m', 'init');

  const commits = new Map<string, Change>();
  for (const change of CHANGES) {
    // oxlint-disable-next-line no-await-in-loop -- each changeset needs a commit of its own
    await write(path.join(dir, '.changeset', change.file), change.content);
    // oxlint-disable-next-line no-await-in-loop
    await git(dir, 'add', '.');
    // oxlint-disable-next-line no-await-in-loop
    await git(dir, 'commit', '-q', '-m', change.file);
    // oxlint-disable-next-line no-await-in-loop
    commits.set(await git(dir, 'rev-parse', 'HEAD'), change);
  }
  return { dir, commits };
}

describe('the built package', () => {
  beforeAll(async () => {
    await run('pnpm', ['run', 'build'], { cwd: ROOT, shell: process.platform === 'win32' });
  }, 60_000);

  afterAll(async () => {
    await Promise.all(dirs.map(async (dir) => rm(dir, { recursive: true, force: true })));
  });

  describe('changeset version, then format', () => {
    it('writes each section with its links and authors', async () => {
      const { dir, commits } = await makeRepo({ repo: REPO });
      const github = await fakeGitHub(commits);
      const env = envWith({ GITHUB_TOKEN: 'test', GITHUB_GRAPHQL_URL: github.url });
      try {
        await run(process.execPath, [CHANGESET, 'version'], { cwd: dir, env });
        const formatted = await run(process.execPath, [BIN, 'format'], { cwd: dir, env });
        expect(formatted.stdout).toContain('Formatted packages/core/CHANGELOG.md: 1.1.0');
      } finally {
        github.close();
      }

      const [fixSha = ''] = [...commits].find(([, change]) => change.file === 'fix-a.md') ?? [];
      await expect(read(path.join(dir, 'packages/core/CHANGELOG.md'))).resolves.toBe(`# core

## 1.1.0

### 💥 Breaking changes

- Reject bad input ([\`${fixSha.slice(0, 7)}\`](${GITHUB}/${REPO}/commit/${fixSha}) by [@bo](${GITHUB}/bo))

  Validate it first.

### ✨ Features

- Add a thing ([#1](${GITHUB}/${REPO}/pull/1) by [@ana](${GITHUB}/ana))

### 📝 Docs

- Explain it ([#3](${GITHUB}/${REPO}/pull/3) by [@cy](${GITHUB}/cy))
`);
      await expect(read(path.join(dir, 'packages/app/CHANGELOG.md'))).resolves.toBe(`# app

## 1.0.1

### 📦 Dependencies

- [\`core@1.1.0\`](${GITHUB}/${REPO}/releases/tag/core%401.1.0)
`);
    }, 30_000);

    it('stops `changeset version` on an invalid option, before writing anything', async () => {
      const { dir } = await makeRepo({ repo: REPO, sections: { feature: { emoji: '✨' } } });
      const failure = await fail(process.execPath, [CHANGESET, 'version'], {
        cwd: dir,
        env: envWith({ GITHUB_TOKEN: 'test', GITHUB_GRAPHQL_URL: 'http://127.0.0.1:9' }),
      });
      expect(`${failure.stdout}${failure.stderr}`).toContain(
        'Invalid changesets-changelog-github-conventional options in .changeset/config.json:\n' +
          '  sections.feature: unknown section',
      );
      await expect(git(dir, 'status', '--porcelain')).resolves.toBe('');
    }, 30_000);
  });

  describe('format', () => {
    // An older version, as changelog-github writes it with `disableThanks`.
    const oldChangelog = `# core

## 1.0.0

### Minor Changes

- [#9](${GITHUB}/${REPO}/pull/9) - feat: first
- Updated dependencies:
  - app@1.0.0
`;

    it('needs no token or network for the newest version', async () => {
      const { dir } = await makeRepo({ repo: REPO });
      await write(path.join(dir, 'packages/core/CHANGELOG.md'), oldChangelog);
      const { stdout } = await run(process.execPath, [BIN, 'format'], { cwd: dir, env: envWith() });
      expect(stdout).toBe('Formatted packages/core/CHANGELOG.md: 1.0.0\n');
      await expect(read(path.join(dir, 'packages/core/CHANGELOG.md'))).resolves.toContain(
        `- First ([#9](${GITHUB}/${REPO}/pull/9))\n`,
      );
    }, 30_000);

    it('looks up the authors of older versions with `--all`', async () => {
      const { dir, commits } = await makeRepo({ repo: REPO });
      await write(path.join(dir, 'packages/core/CHANGELOG.md'), oldChangelog);
      const github = await fakeGitHub(commits);
      try {
        await run(process.execPath, [BIN, 'format', '--all'], {
          cwd: dir,
          env: envWith({ GITHUB_TOKEN: 'test', GITHUB_GRAPHQL_URL: github.url }),
        });
      } finally {
        github.close();
      }
      await expect(read(path.join(dir, 'packages/core/CHANGELOG.md'))).resolves.toContain(
        `- First ([#9](${GITHUB}/${REPO}/pull/9) by [@dee](${GITHUB}/dee))\n`,
      );
    }, 30_000);

    it("reads the repository and server from the repo's .env", async () => {
      const { dir } = await makeRepo({});
      await write(
        path.join(dir, '.env'),
        'GITHUB_REPOSITORY=owner/repo\nGITHUB_SERVER_URL=https://ghe.example.com\n',
      );
      await write(path.join(dir, 'packages/core/CHANGELOG.md'), oldChangelog);
      await run(process.execPath, [BIN, 'format'], { cwd: dir, env: envWith() });
      await expect(read(path.join(dir, 'packages/core/CHANGELOG.md'))).resolves.toContain(
        '- [`app@1.0.0`](https://ghe.example.com/owner/repo/releases/tag/app%401.0.0)\n',
      );
    }, 30_000);
  });

  describe('check', () => {
    it('passes changesets that open with a conventional type', async () => {
      const { dir } = await makeRepo({ repo: REPO });
      const { stdout } = await run(process.execPath, [BIN, 'check'], { cwd: dir });
      expect(stdout).toBe('Every changeset opens with a conventional type (3 checked)\n');
    }, 30_000);

    it('says so in a repo without Changesets', async () => {
      const { dir } = await makeRepo({ repo: REPO });
      await rm(path.join(dir, '.changeset'), { recursive: true });
      const failure = await fail(process.execPath, [BIN, 'check'], { cwd: dir });
      expect(failure.code).toBe(1);
      expect(failure.stderr).toContain('No .changeset directory in');
    }, 30_000);

    it('names each changeset that does not, and fails', async () => {
      const { dir } = await makeRepo({ repo: REPO });
      await write(
        path.join(dir, '.changeset/bad.md'),
        '---\n"core": patch\n---\n\nFixed a thing\n',
      );
      await write(
        path.join(dir, '.changeset/odd.md'),
        '---\n"core": patch\n---\n\nfeature: a thing\n',
      );
      await write(path.join(dir, '.changeset/empty.md'), '---\n---\n');
      const failure = await fail(process.execPath, [BIN, 'check'], { cwd: dir });
      expect(failure.code).toBe(1);
      expect(failure.stderr).toMatch(
        /^\.changeset\/bad\.md: "Fixed a thing" opens with no conventional type, as in "feat: summary"\n\.changeset\/odd\.md: "feature" is not a conventional type\n\nOpen the summary with one of these types/u,
      );
    }, 30_000);
  });
});
