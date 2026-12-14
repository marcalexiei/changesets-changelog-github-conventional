/** The types of commitizen's `conventional-commit-types`, in the order their sections appear. */
export const COMMIT_TYPES = [
  'feat',
  'fix',
  'perf',
  'refactor',
  'revert',
  'docs',
  'style',
  'test',
  'build',
  'ci',
  'chore',
] as const;

export type CommitType = (typeof COMMIT_TYPES)[number];

/** What a section holds: breaking changes, one commit type, the entries of no known type, or dependency bumps. */
export type SectionKey = 'breaking' | CommitType | 'other' | 'deps';

export interface Section {
  emoji: string;
  title: string;
}

/** Each section's default heading, in the order a version lists them. */
export const DEFAULT_SECTIONS: Readonly<Record<SectionKey, Readonly<Section>>> = {
  breaking: { emoji: '💥', title: 'Breaking changes' },
  feat: { emoji: '✨', title: 'Features' },
  fix: { emoji: '🐛', title: 'Fixes' },
  perf: { emoji: '⚡️', title: 'Performance' },
  refactor: { emoji: '♻️', title: 'Refactors' },
  revert: { emoji: '⏪️', title: 'Reverts' },
  docs: { emoji: '📝', title: 'Docs' },
  style: { emoji: '🎨', title: 'Style' },
  test: { emoji: '✅', title: 'Tests' },
  build: { emoji: '🔨', title: 'Build' },
  ci: { emoji: '👷', title: 'CI' },
  chore: { emoji: '🧹', title: 'Chores' },
  other: { emoji: '🔧', title: 'Other' },
  deps: { emoji: '📦', title: 'Dependencies' },
};

export const SECTION_KEYS: ReadonlyArray<SectionKey> = Object.keys(
  DEFAULT_SECTIONS,
) as Array<SectionKey>;

export function isCommitType(type: string): type is CommitType {
  return (COMMIT_TYPES as ReadonlyArray<string>).includes(type);
}
