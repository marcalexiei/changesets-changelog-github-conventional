import { describe, expect, it } from 'vitest';

import { parseOptions } from '../src/options.ts';
import { DEFAULT_SECTIONS } from '../src/sections.ts';

describe(parseOptions, () => {
  it('takes no options, as when `changelog` is only the package name', () => {
    expect(parseOptions(undefined)).toStrictEqual({ repo: undefined, sections: DEFAULT_SECTIONS });
    expect(parseOptions(null)).toStrictEqual({ repo: undefined, sections: DEFAULT_SECTIONS });
  });

  it('lays each section override over its default', () => {
    const { repo, sections } = parseOptions({
      repo: 'parlajs/parla',
      sections: { perf: { emoji: '🏎️' }, docs: { title: 'Documentation' }, chore: { emoji: '' } },
    });
    expect(repo).toBe('parlajs/parla');
    expect(sections.perf).toStrictEqual({ emoji: '🏎️', title: 'Performance' });
    expect(sections.docs).toStrictEqual({ emoji: '📝', title: 'Documentation' });
    expect(sections.chore).toStrictEqual({ emoji: '', title: 'Chores' });
    expect(sections.feat).toStrictEqual(DEFAULT_SECTIONS.feat);
  });

  it.each([
    [{ section: {} }, 'section: unknown option: the options are `repo` and `sections`'],
    [{ disableThanks: true }, 'disableThanks: unknown option'],
    [
      { sections: { feature: {} } },
      'sections.feature: unknown section: expected one of breaking, feat',
    ],
    [{ sections: { perf: { icon: 'x' } } }, 'sections.perf.icon: unknown option: a section takes'],
    [{ sections: { perf: { emoji: 1 } } }, 'sections.perf.emoji: expected a string, received 1'],
    [{ sections: { docs: { title: '' } } }, 'sections.docs.title: expected a non-empty string'],
    [{ sections: { docs: 'Docs' } }, 'sections.docs: expected an object, received "Docs"'],
    [
      { sections: { fix: { emoji: '', title: 'Patch Changes' } } },
      'sections.fix.title: expected a title other than the headings Changesets writes',
    ],
    [{ repo: 'parla' }, 'repo: expected "owner/name"'],
    ['parlajs/parla', '(options): expected an object, received "parlajs/parla"'],
  ])('rejects %j', (input, message) => {
    expect(() => parseOptions(input)).toThrow(message);
  });

  it('names every problem at once', () => {
    expect(() => parseOptions({ repo: 1, extra: true })).toThrow(
      'Invalid changesets-changelog-github-conventional options in .changeset/config.json:\n' +
        '  repo: expected a string, received 1\n' +
        '  extra: unknown option: the options are `repo` and `sections`',
    );
  });
});
