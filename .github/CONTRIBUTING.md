# Contributing

```bash
pnpm install
pnpm validate   # every check CI runs; run it before a pull request
```

A change to the package carries a changeset (`pnpm exec changeset`); its summary opens with a
conventional type, as `pnpm lint:changesets` checks. The repo writes its own changelog with the
package, from `src`.

## Workflows that commit

The lefthook `pre-commit` hook formats, lints and tests; a committing workflow sets `LEFTHOOK: 0`.

## Releasing

1. Merge the `chore: release` pull request: CI stages the new version on npm.
2. Approve it on npm (`npm stage approve <id>`, or the package page).
3. Run the Release workflow by hand, before merging anything else: it tags the version and creates
   the GitHub release, or fails if the version is not on npm yet or was published from an earlier
   commit.

## License

Contributions are under the [MIT License](../LICENSE). Report bugs and propose changes in
[issues](https://github.com/marcalexiei/changesets-changelog-github-conventional/issues/new).
