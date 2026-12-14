import { parsePrefix } from './conventional.ts';
import { isCommitType, SECTION_KEYS } from './sections.ts';
import type { Section, SectionKey } from './sections.ts';

export interface EntryRef {
  pr: number | undefined;
  commit: string | undefined;
}

export interface FormatOptions {
  sections: Readonly<Record<SectionKey, Section>>;
  /** Every version still under Changesets' headings, not only the newest. */
  all: boolean;
  /** Where a dependency's new version is released. */
  releaseUrl: (name: string, version: string) => string;
  /** Looks up who made a change its line names no one for. */
  findAuthors?: ((ref: EntryRef) => Promise<Array<string>>) | undefined;
}

export interface FormatResult {
  text: string;
  /** The versions whose sections were rewritten. */
  versions: Array<string>;
}

interface Entry extends EntryRef {
  key: SectionKey;
  text: string;
  link: string | undefined;
  authors: Array<string>;
  body: Array<string>;
}

interface Dependency {
  name: string;
  version: string;
}

const CHANGESETS_HEADING = /^### (?:Major|Minor|Patch) Changes$/u;
const MAJOR_HEADING = '### Major Changes';
// What Changesets writes as a version heading, so `## About` above it is not taken for one.
const VERSION_HEADING = /^## \d+\.\d+\.\d+(?:[-+]\S*)?$/u;
const DEPENDENCIES = /^- Updated dependencies\b/u;
// What `@changesets/changelog-github` writes: `- [#1](…) [`abc1234`](…) Thanks [@user](…)! - summary`
const GITHUB_LINE =
  /^- (?:(?<prLink>\[#(?<pr>\d+)\]\([^)]*\)) )?(?:(?<commitLink>\[`(?<commit>[\da-f]+)`\]\([^)]*\)) )?(?:Thanks (?<authors>\[@.+?)! )?- (?<summary>.*)$/u;
const AUTHOR = /\[@[^\]]+\]\([^)]*\)/gu;
const DEPENDENCY_LINE = /^\s+- (?<name>@?[^@\s]+)@(?<version>\S+)$/u;
const DEPENDENCY_CODE = /`(?<name>@?[^@`\s]+)@(?<version>[^`\s]+)`/gu;

const authorList = new Intl.ListFormat('en', { type: 'conjunction' });

function capitalise(text: string): string {
  return text.replace(/^\p{Ll}/u, (letter) => letter.toUpperCase());
}

function parseEntry([first = '', ...rest]: Array<string>, major: boolean): Entry {
  const groups = GITHUB_LINE.exec(first)?.groups;
  const summary = groups?.['summary'] ?? first.slice(2);
  const prefix = parsePrefix(summary);
  const type = prefix?.type;

  let key: SectionKey = 'other';
  // A major bump is breaking whether or not the summary says so with `!`.
  if (major || prefix?.breaking === true) {
    key = 'breaking';
  } else if (type !== undefined && isCommitType(type)) {
    key = type;
  }
  // An unknown type keeps its prefix, so the entry still says what it is.
  let text = capitalise(summary);
  if (prefix !== undefined && key !== 'other') {
    text =
      prefix.scope === undefined
        ? capitalise(prefix.text)
        : `**${prefix.scope}:** ${capitalise(prefix.text)}`;
  }

  const pr = groups?.['pr'];
  const body = rest.map((line) => (line.trim() === '' ? '' : line));
  while (body.at(-1) === '') {
    body.pop();
  }
  return {
    key,
    text,
    pr: pr === undefined ? undefined : Number(pr),
    commit: groups?.['commit'],
    link: groups?.['prLink'] ?? groups?.['commitLink'],
    authors: [...(groups?.['authors'] ?? '').matchAll(AUTHOR)].map(([link]) => link),
    body,
  };
}

async function withAuthors(
  entry: Entry,
  findAuthors: FormatOptions['findAuthors'],
): Promise<Entry> {
  if (
    entry.authors.length > 0 ||
    findAuthors === undefined ||
    (entry.pr === undefined && entry.commit === undefined)
  ) {
    return entry;
  }
  return { ...entry, authors: await findAuthors({ pr: entry.pr, commit: entry.commit }) };
}

function parseDependencies([first = '', ...rest]: Array<string>): Array<Dependency> {
  const inline = [...first.matchAll(DEPENDENCY_CODE)];
  const listed = rest.map((line) => DEPENDENCY_LINE.exec(line)).filter((match) => match !== null);
  return [...inline, ...listed].map(({ groups }) => ({
    name: groups?.['name'] ?? '',
    version: groups?.['version'] ?? '',
  }));
}

function renderEntry(entry: Entry): Array<string> {
  const by = entry.authors.length > 0 ? `by ${authorList.format(entry.authors)}` : undefined;
  const meta = [entry.link, by].filter((part) => part !== undefined).join(' ');
  return [`- ${entry.text}${meta === '' ? '' : ` (${meta})`}`, ...entry.body];
}

function sectionHeading({ emoji, title }: Section): string {
  return `### ${[emoji, title].filter((part) => part !== '').join(' ')}`;
}

function versionOf([heading = '']: Array<string>): string {
  return heading.slice('## '.length);
}

interface Item {
  lines: Array<string>;
  /** Listed under Changesets' Major Changes. */
  major: boolean;
}

/** Splits a version into the notes above Changesets' first heading and its list entries. */
function splitVersion([heading = '', ...rest]: Array<string>): {
  intro: string;
  items: Array<Item>;
} {
  const firstHeading = rest.findIndex((line) => CHANGESETS_HEADING.test(line));
  const items: Array<Item> = [];
  let item: Array<string> | undefined;
  let major = false;
  for (const line of rest.slice(firstHeading)) {
    if (CHANGESETS_HEADING.test(line)) {
      item = undefined;
      major = line === MAJOR_HEADING;
    } else if (line.startsWith('- ')) {
      item = [line];
      items.push({ lines: item, major });
    } else if (line.trim() === '' || /^\s/u.test(line)) {
      item?.push(line);
    } else {
      throw new Error(`Cannot sort ${heading}: "${line}" is not part of a list entry`);
    }
  }
  return { intro: rest.slice(0, firstHeading).join('\n').trim(), items };
}

async function formatVersion(block: Array<string>, options: FormatOptions): Promise<Array<string>> {
  const [heading = ''] = block;
  // Notes written above Changesets' first heading introduce the version, so they stay on top.
  const { intro, items } = splitVersion(block);

  const dependencies: Array<Dependency> = [];
  const changes: Array<Item> = [];
  for (const { lines, major: isMajor } of items) {
    // Prose that merely starts with "Updated dependencies" names none, so it stays an entry.
    const found = DEPENDENCIES.test(lines[0] ?? '') ? parseDependencies(lines) : [];
    if (found.length > 0) {
      dependencies.push(...found);
    } else {
      changes.push({ lines, major: isMajor });
    }
  }
  const entries = await Promise.all(
    changes.map(async ({ lines, major: isMajor }) =>
      withAuthors(parseEntry(lines, isMajor), options.findAuthors),
    ),
  );

  const out = intro === '' ? [heading, ''] : [heading, '', intro, ''];
  for (const key of SECTION_KEYS) {
    const group = entries.filter((entry) => entry.key === key);
    if (group.length > 0) {
      out.push(
        sectionHeading(options.sections[key]),
        '',
        ...group.flatMap((entry, index) => [...(index > 0 ? [''] : []), ...renderEntry(entry)]),
        '',
      );
    }
  }
  const unique = [
    ...new Map(dependencies.map((dep) => [`${dep.name}@${dep.version}`, dep])).values(),
  ];
  if (unique.length > 0) {
    out.push(
      sectionHeading(options.sections.deps),
      '',
      ...unique.map(
        ({ name, version }) => `- [\`${name}@${version}\`](${options.releaseUrl(name, version)})`,
      ),
      '',
    );
  }
  return out;
}

/** Sorts a CHANGELOG.md's versions still under Changesets' Major/Minor/Patch headings into sections. */
export async function formatChangelog(text: string, options: FormatOptions): Promise<FormatResult> {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(/\r?\n/u);
  const starts = lines.flatMap((line, index) => (line.startsWith('## ') ? [index] : []));
  const blocks = starts.map((start, index) => lines.slice(start, starts[index + 1]));
  const newest = blocks.find(([heading = '']) => VERSION_HEADING.test(heading));
  const targets = blocks.filter(
    (block) =>
      (options.all || block === newest) && block.some((line) => CHANGESETS_HEADING.test(line)),
  );
  if (targets.length === 0) {
    return { text, versions: [] };
  }

  const formatted = new Map(
    await Promise.all(
      targets.map(async (block) => [block, await formatVersion(block, options)] as const),
    ),
  );
  const head = lines.slice(0, starts[0]);
  const out = [...head, ...blocks.flatMap((block) => formatted.get(block) ?? block)];
  return {
    text: out.join(eol),
    versions: targets.map((block) => versionOf(block)),
  };
}
