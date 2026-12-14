import { describe, expect, it } from 'vitest';

import { checkSummary, describeTypes, parsePrefix } from '../src/conventional.ts';

describe(parsePrefix, () => {
  it.each([
    ['feat: add x', { type: 'feat', scope: undefined, breaking: false, text: 'add x' }],
    ['fix(core)!: drop y', { type: 'fix', scope: 'core', breaking: true, text: 'drop y' }],
    ['chore(): tidy', { type: 'chore', scope: undefined, breaking: false, text: 'tidy' }],
  ])('splits %j', (line, prefix) => {
    expect(parsePrefix(line)).toStrictEqual(prefix);
  });

  it.each(['add x', 'feat:add x', 'feat: ', 'Merge branch: main x'])('finds none in %j', (line) => {
    expect(parsePrefix(line)).toBeUndefined();
  });
});

describe(checkSummary, () => {
  it('accepts every conventional type, with a scope or a `!`', () => {
    expect(checkSummary('feat: add x')).toBeUndefined();
    expect(checkSummary('refactor(core)!: rename y')).toBeUndefined();
  });

  it('names what is missing or unknown', () => {
    expect(checkSummary('add x')).toBe(
      '"add x" opens with no conventional type, as in "feat: summary"',
    );
    expect(checkSummary('feature: add x')).toBe('"feature" is not a conventional type');
  });

  it('describes each type from conventional-commit-types', () => {
    expect(describeTypes()).toContain('  feat     A new feature');
    expect(describeTypes().split('\n')).toHaveLength(11);
  });
});
