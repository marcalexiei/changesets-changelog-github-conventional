import { readFile } from 'node:fs/promises';

import { describe, expect, it, vi } from 'vitest';

import { formatChangelog } from '../src/format.ts';
import type { FormatOptions } from '../src/format.ts';
import { parseOptions } from '../src/options.ts';

const REPO = 'https://github.com/parlajs/parla';
const pr = (number: number): string => `[#${number}](${REPO}/pull/${number})`;
const sha = (hash: string): string => `[\`${hash}\`](${REPO}/commit/${hash}0000)`;
const user = (login: string): string => `[@${login}](https://github.com/${login})`;

const options = (overrides: Partial<FormatOptions> = {}): FormatOptions => ({
  sections: parseOptions(undefined).sections,
  all: false,
  releaseUrl: (name, version) => `${REPO}/releases/tag/${encodeURIComponent(`${name}@${version}`)}`,
  ...overrides,
});

type FindAuthors = NonNullable<FormatOptions['findAuthors']>;

async function format(text: string, overrides?: Partial<FormatOptions>): Promise<string> {
  const result = await formatChangelog(text, options(overrides));
  return result.text;
}

describe(formatChangelog, () => {
  it('sorts entries into sections, breaking changes first, and moves the link last', async () => {
    const text = `# pkg

## 1.0.0

### Major Changes

- ${pr(3)} ${sha('ccccccc')} Thanks ${user('ana')}! - refactor!: \`a\` is now \`b\`

  Rename the import.

### Minor Changes

- ${pr(1)} ${sha('aaaaaaa')} Thanks ${user('ana')}! - feat: add \`c\`

### Patch Changes

- ${pr(2)} ${sha('bbbbbbb')} Thanks ${user('bo')}! - fix: a crash
- ${pr(4)} ${sha('ddddddd')} Thanks ${user('bo')}! - docs: a typo
`;
    await expect(format(text)).resolves.toBe(`# pkg

## 1.0.0

### 💥 Breaking changes

- \`a\` is now \`b\` (${pr(3)} by ${user('ana')})

  Rename the import.

### ✨ Features

- Add \`c\` (${pr(1)} by ${user('ana')})

### 🐛 Fixes

- A crash (${pr(2)} by ${user('bo')})

### 📝 Docs

- A typo (${pr(4)} by ${user('bo')})
`);
  });

  it('links the commit of a change without a PR', async () => {
    const text = `## 1.0.0\n\n### Patch Changes\n\n- ${sha('abcdef1')} Thanks ${user('ana')}! - fix: a crash\n`;
    await expect(format(text)).resolves.toContain(
      `- A crash (${sha('abcdef1')} by ${user('ana')})`,
    );
  });

  it('writes an entry with no link and no author as its summary alone', async () => {
    const text = '## 1.0.0\n\n### Patch Changes\n\n- fix: a crash\n';
    await expect(format(text)).resolves.toBe('## 1.0.0\n\n### 🐛 Fixes\n\n- A crash\n');
  });

  it('names every author', async () => {
    const text = `## 1.0.0\n\n### Patch Changes\n\n- ${pr(1)} Thanks ${user('ana')}, ${user('bo')}, ${user('cy')}! - fix: a crash\n`;
    await expect(format(text)).resolves.toContain(
      `- A crash (${pr(1)} by ${user('ana')}, ${user('bo')}, and ${user('cy')})`,
    );
  });

  it('keeps a scope, in bold', async () => {
    const text = '## 1.0.0\n\n### Minor Changes\n\n- feat(cli): add `--all`\n';
    await expect(format(text)).resolves.toContain('- **cli:** Add `--all`');
  });

  it('files a summary of no known type under Other, prefix and all', async () => {
    const text = '## 1.0.0\n\n### Patch Changes\n\n- security: escape x\n\n- update y\n';
    await expect(format(text)).resolves.toBe(
      '## 1.0.0\n\n### 🔧 Other\n\n- Security: escape x\n\n- Update y\n',
    );
  });

  it('files any type with a `!` under breaking changes', async () => {
    const text = '## 1.0.0\n\n### Minor Changes\n\n- fix!: reject x\n\n- security!: reject y\n';
    await expect(format(text)).resolves.toBe(
      '## 1.0.0\n\n### 💥 Breaking changes\n\n- Reject x\n\n- Reject y\n',
    );
  });

  it('files every entry of a major bump under breaking changes, `!` or not', async () => {
    const text =
      '## 2.0.0\n\n### Major Changes\n\n- refactor: remove x\n\n- Drop y\n\n### Minor Changes\n\n- feat: add z\n';
    await expect(format(text)).resolves.toBe(
      '## 2.0.0\n\n### 💥 Breaking changes\n\n- Remove x\n\n- Drop y\n\n### ✨ Features\n\n- Add z\n',
    );
  });

  it("keeps the notes written above the first heading as the version's introduction", async () => {
    const text =
      '## 2.0.0\n\n**No more `eslint`.**\nIt loads without it.\n\n### Minor Changes\n\n- feat: add z\n';
    await expect(format(text)).resolves.toBe(
      '## 2.0.0\n\n**No more `eslint`.**\nIt loads without it.\n\n### ✨ Features\n\n- Add z\n',
    );
  });

  it('files a type in capitals under Other, as `check` rejects it', async () => {
    const text = '## 1.0.0\n\n### Minor Changes\n\n- Feat(api): add x\n';
    await expect(format(text)).resolves.toBe('## 1.0.0\n\n### 🔧 Other\n\n- Feat(api): add x\n');
  });

  it('keeps prose that starts with "Updated dependencies" as an entry', async () => {
    const text =
      '## 1.0.0\n\n### Patch Changes\n\n- Updated dependencies of the build\n\n  To the latest.\n';
    await expect(format(text)).resolves.toBe(
      '## 1.0.0\n\n### 🔧 Other\n\n- Updated dependencies of the build\n\n  To the latest.\n',
    );
  });

  it('keeps Windows line endings', async () => {
    const text = '# pkg\r\n\r\n## 1.0.0\r\n\r\n### Patch Changes\r\n\r\n- fix(x): a\r\n';
    await expect(format(text)).resolves.toBe(
      '# pkg\r\n\r\n## 1.0.0\r\n\r\n### 🐛 Fixes\r\n\r\n- **x:** A\r\n',
    );
  });

  it('finds the newest version below headings that are not versions', async () => {
    const text = '# pkg\n\n## About\n\nText.\n\n## 1.0.0-next.0\n\n### Patch Changes\n\n- fix: a\n';
    const result = await formatChangelog(text, options());
    expect(result.versions).toStrictEqual(['1.0.0-next.0']);
    expect(result.text).toBe(
      '# pkg\n\n## About\n\nText.\n\n## 1.0.0-next.0\n\n### 🐛 Fixes\n\n- A\n',
    );
  });

  it('links each dependency to its release, however Changesets listed it', async () => {
    const text = `## 1.0.0

### Patch Changes

- Updated dependencies [${sha('aaaaaaa')}]:
  - @parlajs/core@0.3.0
- Updated dependencies:
  - plain@1.2.3
- Updated dependencies: \`@parlajs/core@0.3.0\`
`;
    await expect(format(text)).resolves.toBe(`## 1.0.0

### 📦 Dependencies

- [\`@parlajs/core@0.3.0\`](${REPO}/releases/tag/%40parlajs%2Fcore%400.3.0)
- [\`plain@1.2.3\`](${REPO}/releases/tag/plain%401.2.3)
`);
  });

  const twoVersions = `# pkg

## 2.0.0

### Patch Changes

- fix: b

## 1.0.0

### Minor Changes

- feat: a
`;

  it('formats only the newest version by default', async () => {
    const result = await formatChangelog(twoVersions, options());
    expect(result.versions).toStrictEqual(['2.0.0']);
    expect(result.text).toContain('### 🐛 Fixes');
    expect(result.text).toContain('### Minor Changes');
  });

  it('formats every version with `all`', async () => {
    const result = await formatChangelog(twoVersions, options({ all: true }));
    expect(result.versions).toStrictEqual(['2.0.0', '1.0.0']);
    expect(result.text).toBe(`# pkg

## 2.0.0

### 🐛 Fixes

- B

## 1.0.0

### ✨ Features

- A
`);
  });

  it('leaves a formatted version as it is', async () => {
    const once = await format(twoVersions, { all: true });
    const twice = await formatChangelog(once, options({ all: true }));
    expect(twice).toStrictEqual({ text: once, versions: [] });
  });

  it('leaves the newest version alone when it is formatted, even with older ones left', async () => {
    const newestDone = twoVersions.replace('### Patch Changes', '### 🐛 Fixes');
    await expect(formatChangelog(newestDone, options())).resolves.toStrictEqual({
      text: newestDone,
      versions: [],
    });
  });

  it('looks up the author of a line that names none', async () => {
    const findAuthors = vi.fn<FindAuthors>().mockResolvedValue([user('ana')]);
    const text = `## 1.0.0\n\n### Patch Changes\n\n- ${pr(7)} ${sha('aaaaaaa')} - fix: a\n- ${pr(8)} Thanks ${user('bo')}! - fix: b\n- fix: c\n`;
    await expect(format(text, { findAuthors })).resolves.toContain(
      `- A (${pr(7)} by ${user('ana')})`,
    );
    expect(findAuthors).toHaveBeenCalledExactlyOnceWith({ pr: 7, commit: 'aaaaaaa' });
  });

  it('writes the headings the options set', async () => {
    const { sections } = parseOptions({
      sections: { fix: { emoji: '', title: 'Bug fixes' } },
    });
    await expect(
      format('## 1.0.0\n\n### Patch Changes\n\n- fix: a\n', { sections }),
    ).resolves.toContain('### Bug fixes\n');
  });

  it('refuses a version with text it cannot place', async () => {
    const text = '## 1.0.0\n\n### Patch Changes\n\nA note.\n\n- fix: a\n';
    await expect(formatChangelog(text, options())).rejects.toThrow(
      'Cannot sort ## 1.0.0: "A note." is not part of a list entry',
    );
  });

  it('leaves a changelog with no versions as it is', async () => {
    await expect(format('# pkg\n')).resolves.toBe('# pkg\n');
  });
});

describe('Parla', () => {
  it.each([
    'compiler',
    'core',
    'format-icu',
    'format-mf2',
    'react',
    'solid',
    'svelte',
    'vue',
    'x18n-plugin',
  ])('formats every version of %s', async (pkg) => {
    const text = await readFile(new URL(`fixtures/parla/${pkg}.md`, import.meta.url), 'utf8');
    const findAuthors = vi.fn<FindAuthors>().mockResolvedValue([user('marcalexiei')]);
    const result = await formatChangelog(text, options({ all: true, findAuthors }));
    await expect(result.text).toMatchFileSnapshot(`__snapshots__/parla/${pkg}.md`);
  });
});
