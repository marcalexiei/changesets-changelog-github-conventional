# changesets-changelog-github-conventional

A [Changesets](https://github.com/changesets/changesets) changelog that sorts each version into
sections by [conventional type](https://www.conventionalcommits.org), with an emoji per section, and
links every entry to its pull request and author on GitHub.

```md
## 2.0.0

### 💥 Breaking changes

- `parse` returns a result instead of throwing ([#42](https://github.com/owner/name/pull/42) by [@ana](https://github.com/ana))

  Check `result.ok` where you caught the error.

### ✨ Features

- **cli:** Add `--watch` ([#40](https://github.com/owner/name/pull/40) by [@bo](https://github.com/bo) and [@cy](https://github.com/cy))

### 🐛 Fixes

- A crash on empty input ([`1a2b3c4`](https://github.com/owner/name/commit/1a2b3c4d) by [@ana](https://github.com/ana))

### 📦 Dependencies

- [`@owner/core@2.0.0`](https://github.com/owner/name/releases/tag/%40owner%2Fcore%402.0.0)
```

It also ships `check`, which fails when a changeset's summary does not open with a conventional type.

## Setup

Requires `@changesets/cli` 3 and Node.js 22.11 or later.

```sh
pnpm add -D changesets-changelog-github-conventional
```

In `.changeset/config.json`:

```json
{
  "changelog": ["changesets-changelog-github-conventional", { "repo": "owner/name" }]
}
```

Changesets writes its own `### Major/Minor/Patch Changes` headings, so a changelog module alone
cannot group by type. Run `format` after `changeset version`:

```json
{
  "scripts": {
    "release:version": "changeset version && changesets-changelog-github-conventional format"
  }
}
```

and point [changesets/action](https://github.com/changesets/action) at that script:
`version-script: pnpm run release:version` on the combined action, or `script: pnpm run release:version` on
`changesets/action/version`.

`changeset version` looks up each changeset's pull request and author on GitHub, as
[`@changesets/changelog-github`](https://github.com/changesets/changesets/tree/main/packages/changelog-github)
does: it needs a `GITHUB_TOKEN`, which changesets/action provides.

## Writing changesets

The summary's first line opens with a type, as a commit message does:

```md
---
'@owner/cli': minor
---

feat(cli): add `--watch`
```

| Summary               | Section             | Entry              |
| --------------------- | ------------------- | ------------------ |
| `feat: add x`         | ✨ Features         | Add x              |
| `fix(react): a crash` | 🐛 Fixes            | **react:** A crash |
| `refactor!: rename x` | 💥 Breaking changes | Rename x           |
| `security: escape x`  | 🔧 Other            | Security: escape x |
| `Escape x`            | 🔧 Other            | Escape x           |

- A `!` before the colon makes the entry a breaking change, whatever the bump, and so does a
  `major` bump without one.
- The type is the lowercase name of one of the 11 types of
  [`conventional-commit-types`](https://github.com/commitizen/conventional-commit-types), as
  commitlint's `config-conventional` uses them.
- The summary's first letter is capitalised. The lines after the first stay as written.

### Sections

In the order a version lists them:

| Key        | Default heading     |
| ---------- | ------------------- |
| `breaking` | 💥 Breaking changes |
| `feat`     | ✨ Features         |
| `fix`      | 🐛 Fixes            |
| `perf`     | ⚡️ Performance      |
| `refactor` | ♻️ Refactors        |
| `revert`   | ⏪️ Reverts          |
| `docs`     | 📝 Docs             |
| `style`    | 🎨 Style            |
| `test`     | ✅ Tests            |
| `build`    | 🔨 Build            |
| `ci`       | 👷 CI               |
| `chore`    | 🧹 Chores           |
| `other`    | 🔧 Other            |
| `deps`     | 📦 Dependencies     |

## Options

```json
{
  "changelog": [
    "changesets-changelog-github-conventional",
    {
      "repo": "owner/name",
      "sections": {
        "fix": { "title": "Bug fixes" },
        "chore": { "emoji": "" }
      }
    }
  ]
}
```

| Option     | Default                      | Description                                                    |
| ---------- | ---------------------------- | -------------------------------------------------------------- |
| `repo`     | `GITHUB_REPOSITORY`          | The repository, as `owner/name`.                               |
| `sections` | [the table above](#sections) | A section's `emoji` and `title`, by key. `""` drops the emoji. |

The options are validated when Changesets loads the module: an unknown key or a wrong value stops
`changeset version` before it writes anything.

## Commands

```sh
changesets-changelog-github-conventional format [--all] [--cwd <dir>]
changesets-changelog-github-conventional check [--cwd <dir>]
```

### `format`

Sorts the newest version of each package's `CHANGELOG.md` into sections, if it is still under
Changesets' headings. It reads the options from `.changeset/config.json`, writes nothing until every
changelog is sorted, and leaves a sorted version as it is. Notes written above Changesets' first
heading stay on top of the version.

`--all` sorts every version still under Changesets' headings: run it once to move a changelog
written by `@changesets/changelog-github` to this format. It looks up the author of each entry that
names none, so it needs a `GITHUB_TOKEN`:

```sh
GITHUB_TOKEN=$(gh auth token) pnpm exec changesets-changelog-github-conventional format --all
```

### `check`

Fails when a pending changeset's summary does not open with a conventional type, and lists the
types. Run it in CI, so a changeset is fixed before it reaches a changelog:

```yaml
- name: Check changesets
  run: pnpm exec changesets-changelog-github-conventional check
```

To hold pull request titles to the same types, for squash merges, add
[action-semantic-pull-request](https://github.com/amannn/action-semantic-pull-request): its default
types are the same 11.

## Environment

Read from the environment, or else from `.env` in the repository's root:

| Variable             | Used for                                                      |
| -------------------- | ------------------------------------------------------------- |
| `GITHUB_TOKEN`       | Looking up pull requests and authors.                         |
| `GITHUB_REPOSITORY`  | The repository, when the options name none.                   |
| `GITHUB_SERVER_URL`  | Links on GitHub Enterprise. Defaults to `https://github.com`. |
| `GITHUB_GRAPHQL_URL` | The API on GitHub Enterprise.                                 |

## License

[MIT](LICENSE)
