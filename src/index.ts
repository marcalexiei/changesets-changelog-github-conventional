import github from '@changesets/changelog-github';
import type { ChangelogFunctions } from '@changesets/types';

import { parseOptions } from './options.ts';

export type { Options, SectionOverride } from './options.ts';
export type { CommitType, SectionKey } from './sections.ts';

/** changelog-github's options: `repo` only, so every line names its author. */
function githubOptions(input: unknown): { repo: string } | null {
  const { repo } = parseOptions(input);
  return repo === undefined ? null : { repo };
}

/**
 * changelog-github's lines, which `changesets-changelog-github-conventional format` sorts
 * into sections after `changeset version`.
 */
const changelogFunctions: ChangelogFunctions = {
  getReleaseLine: async (changeset, type, options) =>
    github.getReleaseLine(changeset, type, githubOptions(options)),
  // The versions only: `format` links each to its release, so changelog-github's commit lookups would be dropped.
  getDependencyReleaseLine: (_changesets, dependencies, options) => {
    parseOptions(options);
    if (dependencies.length === 0) {
      return '';
    }
    return [
      '- Updated dependencies:',
      ...dependencies.map(({ name, newVersion }) => `  - ${name}@${newVersion}`),
    ].join('\n');
  },
};

export default changelogFunctions;
