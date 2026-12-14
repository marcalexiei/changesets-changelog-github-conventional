import conventionalCommitTypes from 'conventional-commit-types/index.json' with { type: 'json' };

import { COMMIT_TYPES, isCommitType } from './sections.ts';

export interface Prefix {
  type: string;
  scope: string | undefined;
  breaking: boolean;
  text: string;
}

const PREFIX = /^(?<type>\w+)(?:\((?<scope>[^()]*)\))?(?<bang>!)?: (?<text>\S.*)$/u;

/** Splits `type(scope)!: text`, or returns `undefined` for a line with no such prefix. */
export function parsePrefix(line: string): Prefix | undefined {
  const { type, scope, bang, text } = PREFIX.exec(line)?.groups ?? {};
  if (type === undefined || text === undefined) {
    return undefined;
  }
  return { type, scope: scope === '' ? undefined : scope, breaking: bang === '!', text };
}

/** What is wrong with a changeset's first line, or `undefined` if it opens with a known type. */
export function checkSummary(line: string): string | undefined {
  const prefix = parsePrefix(line);
  if (prefix === undefined) {
    return `"${line}" opens with no conventional type, as in "feat: summary"`;
  }
  if (!isCommitType(prefix.type)) {
    return `"${prefix.type}" is not a conventional type`;
  }
  return undefined;
}

/** Each type with what it is for, from `conventional-commit-types`. */
export function describeTypes(): string {
  const descriptions: Record<string, { description: string }> = conventionalCommitTypes.types;
  return COMMIT_TYPES.map((type) => `  ${type.padEnd(8)} ${descriptions[type]?.description ?? ''}`)
    .join('\n')
    .trimEnd();
}
