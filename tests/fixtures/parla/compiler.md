# @parlajs/compiler

## 0.4.0

### Minor Changes

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - feat!: only `parla check --unused` reports unused messages

  No build cuts them.
  Drop `usage.prune` and run `parla check --unused`, which needs `usage`: `check` and `build` no longer warn `unused-key`. `build()` takes `unused: true` in place of `usage: true`. A namespace read where the scan cannot follow is reported as `unfollowed-read`, whose `level` is `'info'`.

- [#268](https://github.com/parlajs/parla/pull/268) [`9c06053`](https://github.com/parlajs/parla/commit/9c06053f19badba5c51227714133687119a34a20) - feat: the usage scan reads `.astro` files with Astro's compiler

  It comes through `astro` 7.3 or later, an optional peer: with an older one or none, what each names counts as read, and `missing-parser` warns.

- [#268](https://github.com/parlajs/parla/pull/268) [`9c06053`](https://github.com/parlajs/parla/commit/9c06053f19badba5c51227714133687119a34a20) - feat!: `scanUsages` and `frozenReads` return promises

  Both come from `@parlajs/compiler/usage`: await them.

- [#268](https://github.com/parlajs/parla/pull/268) [`9c06053`](https://github.com/parlajs/parla/commit/9c06053f19badba5c51227714133687119a34a20) - feat: the usage scan reads `.svelte` files with `svelte/compiler`

  It is an optional peer: without it, what each names counts as read, and `missing-parser` (x18n: `parla-missing-parser`) warns.

- [#268](https://github.com/parlajs/parla/pull/268) [`9c06053`](https://github.com/parlajs/parla/commit/9c06053f19badba5c51227714133687119a34a20) - feat: the usage scan reads `.vue` files with `vue/compiler-sfc`

  It is an optional peer: without it, what each names counts as read, and `missing-parser` warns.

### Patch Changes

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - perf: a select's params per branch are found in time linear in its keys

  10,000 keys took 2 s.

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: a select's params are typed per branch after or in a plural

  They are typed as when the select comes first, and a key needs only the `*` variants it can reach.

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: a select's `"other"` needs only its catch-all branch's params

  It needed every branch's.

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: a rebuild in watch mode takes 15% less time

  `Intl` is asked about a locale's digits once.

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: the usage scan takes 7% less time

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: a key written twice in one JSON object is a `key-conflict` error

  `JSON.parse` kept the last silently.

- [#252](https://github.com/parlajs/parla/pull/252) [`d98e381`](https://github.com/parlajs/parla/commit/d98e381ae122d42d3d48d14c7527bc9b72e63def) - docs: the READMEs cover every framework adapter

- [#267](https://github.com/parlajs/parla/pull/267) [`2076be5`](https://github.com/parlajs/parla/commit/2076be556ecbc2f6a3bdaea420024f3eb87f3da0) - perf: independent selectors join their texts

  A message joins them one after another, instead of writing a case per combination: 13 two-way selects took 1.5 MB, and take under 1 kB.

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: an `@` in a message starts no JSDoc tag on its key

  Where it did, `@deprecated` struck the key through.

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: `parla-unloaded-namespace` takes no `{ [name]: […] }` for a `namespaces` option

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: `parla check --unused` reads names that start with a dot

  It skips `.git`, warns of an `include` that matches no file, and excludes a folder written with a trailing slash.

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: `usage.exclude` skips `node_modules` wherever `include` reaches

  It skips a glob led by `**` there too, as in `../shared`.

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: `usage.exclude` applies in a folder whose path holds glob characters

  One such character is `[`.

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: the usage scan follows more of the ways a namespace is loaded

  It follows one loaded by a dropped `load`, a `namespaces` prop or option, or a list built elsewhere. It reads no key from a React hook's dependency array, and skips a `.load` on an installed package that depends on no Parla package, `yaml.load(text)`.

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: the usage scan reads more of Vue, Svelte and Astro templates

- [#264](https://github.com/parlajs/parla/pull/264) [`1a62660`](https://github.com/parlajs/parla/commit/1a62660d4040e5bedc4609a374030d53122d9aca) - fix: the usage scan keeps whole more namespaces

  It keeps whole one passed on through `arguments`, imported by `import x = require(…)`, loaded by `createRequire`, or named with another extension or a query, and reads a file nested too deeply to scan as one it cannot parse.

## 0.3.0

### Minor Changes

- [#239](https://github.com/parlajs/parla/pull/239) [`5816a40`](https://github.com/parlajs/parla/commit/5816a40680f359832b4c6a29d7ac4ec9486f1d5f) - feat: `parla check --gaps` reports gaps in locales with a fallback

## 0.2.1

### Patch Changes

- [#227](https://github.com/parlajs/parla/pull/227) [`26c66c2`](https://github.com/parlajs/parla/commit/26c66c254e209bbdb9e287dada65f7412f323259) - docs: each adapter's pages live under `adapters/<framework>/`

## 0.2.0

### Minor Changes

- [#196](https://github.com/parlajs/parla/pull/196) [`21f105f`](https://github.com/parlajs/parla/commit/21f105f7d7207509b1e453d598c9262586640cb3) - feat!: `createParla` checks the format of `catalog.js`

  Run `parla build` after upgrading; a `Catalog` written by hand needs `format: 1`. The runtime internals leave the public API: `createRuntime`, `Loader`, `MessageFactory`, `MessageModule`, `MessageRuntime`, `RuntimeOptions` and `SelectorValue` are no longer exported.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: `useParla` is synchronous in Vue and Svelte

  Load first, in a route's loader or a `<ParlaLoad>`; otherwise `useParla` throws, naming what to load.
  Remove the `await` before `useParla`: Vue still compiles one, and keeps `setup` async. Neither
  `<Suspense>` in Vue nor `experimental.async` in Svelte is needed any longer.

### Patch Changes

- [#178](https://github.com/parlajs/parla/pull/178) [`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699) - feat: `@parlajs/core` ships its docs for coding agents

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- [#207](https://github.com/parlajs/parla/pull/207) [`f969211`](https://github.com/parlajs/parla/commit/f969211bd8f9e9525ff0d745c47ba4ba1aabf854) - feat: `parla --version`

  An unknown command is named before the help, counts of one are singular, and a format package the config imports but nobody installed says to install it.

- [#199](https://github.com/parlajs/parla/pull/199) [`70ee477`](https://github.com/parlajs/parla/commit/70ee477d4179820080f85c0bd448178d8f6db5bd) - fix: an unknown config key fails with the nearest known key

  So does a key of the wrong type, and `-c` naming a missing file is a config error.

- [#202](https://github.com/parlajs/parla/pull/202) [`865923b`](https://github.com/parlajs/parla/commit/865923b202402162240ede27747a1147d6a854d4) - feat: diagnostics give the line and column of their key

  They are printed as `file:line:column`, and the Vite overlay links the first error to it.

- [#209](https://github.com/parlajs/parla/pull/209) [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a) - docs: each package's `homepage` is its page on the docs site

  `parla --help` names `AGENTS.md` under `init`.

- [#198](https://github.com/parlajs/parla/pull/198) [`1082a02`](https://github.com/parlajs/parla/commit/1082a02e14e6ceafed9e6a83e7d6565e3fb8f6bc) - feat: `parla init` puts `parla build` before a `tsc` build script

  Without it, `tsc` fails on a clean checkout of a Vite app.

- [#201](https://github.com/parlajs/parla/pull/201) [`371d47d`](https://github.com/parlajs/parla/commit/371d47dc8ef543a68bf45cf5226e3fdedd69e98b) - feat: `parla init` prints the scripts and the guide for a Next.js app

- [#204](https://github.com/parlajs/parla/pull/204) [`131878a`](https://github.com/parlajs/parla/commit/131878aeac45d6b0f4cae624e68c9b1a397a4472) - feat: a custom function of kind `'list'` takes an array of strings

  It is for `Intl.ListFormat`.

- [#216](https://github.com/parlajs/parla/pull/216) [`5260d36`](https://github.com/parlajs/parla/commit/5260d36aa6011aa0b627221c362f99121a8e51cc) - fix: MF2 markup with options fails the build

  A renderer takes only its children: pass each option's value as a param instead.

- [#215](https://github.com/parlajs/parla/pull/215) [`5b83075`](https://github.com/parlajs/parla/commit/5b83075a382fae1b12e2b522c35f2f582e1b2d0c) - fix: a message that names both markup and a param fails the build

  A call could not pass the markup.

- [#218](https://github.com/parlajs/parla/pull/218) [`52221bb`](https://github.com/parlajs/parla/commit/52221bb5a7f76b413fedd7474e24e71f90625bc8) - perf: a chunk's text messages share one function

  A group past 127 keys is one literal: less heap, and a faster first load.

- [#206](https://github.com/parlajs/parla/pull/206) [`ee2f321`](https://github.com/parlajs/parla/commit/ee2f321b79458ce483a22c4a81cea7bc1bd3655c) - feat: a message named `then` warns (`then-key`)

  It makes its group a thenable that `await` never settles.

- [#211](https://github.com/parlajs/parla/pull/211) [`8453158`](https://github.com/parlajs/parla/commit/8453158cd2d45713f229edecd8b76269a19741a1) - feat: `usage` in the config reports unused messages as `unused-key`

  With `prune`, `parla build` leaves them out of the chunks.

## 0.1.0

### Minor Changes

- [#46](https://github.com/parlajs/parla/pull/46) [`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5) - feat: initial release
