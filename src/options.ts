import {
  check,
  getDotPath,
  nonEmpty,
  nullish,
  optional,
  pipe,
  regex,
  safeParse,
  strictObject,
  string,
} from 'valibot';
import type { ErrorMessage, StrictObjectIssue, StringIssue } from 'valibot';

import { DEFAULT_SECTIONS, SECTION_KEYS } from './sections.ts';
import type { Section, SectionKey } from './sections.ts';

export interface SectionOverride {
  emoji?: string | undefined;
  title?: string | undefined;
}

/** The second element of `changelog` in `.changeset/config.json`. */
export interface Options {
  /** `owner/name`; defaults to `GITHUB_REPOSITORY`, as in `@changesets/changelog-github`. */
  repo?: string | undefined;
  /** Each section's emoji and title, over the defaults. */
  sections?: Partial<Record<SectionKey, SectionOverride>> | undefined;
}

export interface ResolvedOptions {
  repo: string | undefined;
  sections: Record<SectionKey, Section>;
}

const strict =
  (unknownKey: string): ErrorMessage<StrictObjectIssue> =>
  (issue) =>
    issue.expected === 'never' ? unknownKey : `expected an object, received ${issue.received}`;

const text: ErrorMessage<StringIssue> = (issue) => `expected a string, received ${issue.received}`;

const SectionSchema = strictObject(
  {
    emoji: optional(string(text)),
    title: optional(
      pipe(
        string(text),
        nonEmpty('expected a non-empty string'),
        // `format` would take the section for one Changesets left and sort it again.
        check(
          (title) => !/^(?:Major|Minor|Patch) Changes$/u.test(title),
          'expected a title other than the headings Changesets writes',
        ),
      ),
    ),
  },
  strict('unknown option: a section takes `emoji` and `title`'),
);

const sectionEntries = Object.fromEntries(
  SECTION_KEYS.map((key) => [key, optional(SectionSchema)]),
);

const SectionsSchema = strictObject(
  sectionEntries,
  strict(`unknown section: expected one of ${SECTION_KEYS.join(', ')}`),
);

const RepoSchema = pipe(string(text), regex(/^[\w.-]+\/[\w.-]+$/u, 'expected "owner/name"'));

const OptionsSchema = nullish(
  strictObject(
    { repo: optional(RepoSchema), sections: optional(SectionsSchema) },
    strict('unknown option: the options are `repo` and `sections`'),
  ),
);

function dropUndefined(override: SectionOverride | undefined): Partial<Section> {
  return Object.fromEntries(
    Object.entries(override ?? {}).filter(([, value]) => value !== undefined),
  );
}

/** Checks the options Changesets passes through unchecked, and fills in the default sections. */
export function parseOptions(input: unknown): ResolvedOptions {
  const result = safeParse(OptionsSchema, input);
  if (!result.success) {
    const issues = result.issues.map(
      (issue) => `  ${getDotPath(issue) ?? '(options)'}: ${issue.message}`,
    );
    throw new Error(
      `Invalid changesets-changelog-github-conventional options in .changeset/config.json:\n${issues.join('\n')}`,
    );
  }
  const overrides: Partial<Record<SectionKey, SectionOverride>> = result.output?.sections ?? {};
  const sections = Object.fromEntries(
    SECTION_KEYS.map((key) => [
      key,
      { ...DEFAULT_SECTIONS[key], ...dropUndefined(overrides[key]) },
    ]),
  ) as Record<SectionKey, Section>;
  return { repo: result.output?.repo, sections };
}
