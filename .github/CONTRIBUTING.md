# Contributing

Set up Node.js and pnpm first: <https://marcalexiei.github.io/contribute/setup-pnpm-nvm.html>

```bash
pnpm install
pnpm validate   # every check CI runs; run it before a pull request
```

A change to the package carries a changeset (`pnpm exec changeset`); its summary opens with a
conventional type, as `pnpm lint:changesets` checks. The repo writes its own changelog with the
package, from `src`.

## Commit rules

<https://marcalexiei.github.io/contribute/commit-rules.html>

## Workflows that commit

The lefthook `pre-commit` hook formats, lints and tests; a committing workflow sets `LEFTHOOK: 0`.

## Releasing

Follow the [staged publishing guide](https://marcalexiei.github.io/contribute/release-npm-staged-publishing.html),
with one difference: there is no Release Tags workflow. After the approval, run the Release workflow
by hand, before merging anything else: it fails if the version was published from an earlier commit.

## License

Contributions are under the [MIT License](../LICENSE). Report bugs and propose changes in
[issues](https://github.com/marcalexiei/changesets-changelog-github-conventional/issues/new).
