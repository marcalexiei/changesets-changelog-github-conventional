import conventionalCommitTypes from 'conventional-commit-types/index.json' with { type: 'json' };
import { describe, expect, expectTypeOf, it } from 'vitest';

import { COMMIT_TYPES, DEFAULT_SECTIONS, SECTION_KEYS } from '../src/sections.ts';
import type { CommitType } from '../src/sections.ts';

describe('sections', () => {
  it('has a section for each of conventional-commit-types', () => {
    expectTypeOf<keyof typeof conventionalCommitTypes.types>().toEqualTypeOf<CommitType>();
    expect(Object.keys(conventionalCommitTypes.types).toSorted()).toStrictEqual(
      [...COMMIT_TYPES].toSorted(),
    );
  });

  it('lists breaking changes first, then the types, then other and dependencies', () => {
    expect(SECTION_KEYS).toStrictEqual(['breaking', ...COMMIT_TYPES, 'other', 'deps']);
    expect(Object.keys(DEFAULT_SECTIONS)).toStrictEqual(SECTION_KEYS);
  });
});
