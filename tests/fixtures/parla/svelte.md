# @parlajs/svelte

## 0.3.0

### Minor Changes

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - feat!: `@parlajs/core/adapter` holds what the adapters share

  `@parlajs/core/app` holds what the adapters re-export.
  An adapter imports `checkInstance` and `parlaMessage` from `@parlajs/core/adapter`, and loads through
  its `loadShown`.

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - feat!: `switchLocale` resolves `false` once a later switch took its place

  Persist a locale only when `await switchLocale(locale)` is `true`.

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - feat!: a switch loads only what is on screen

  `useParla` and `<ParlaLoad>` retain what they show while it is shown.
  Code outside a framework that shows namespaces a component shows too calls `parla.retain([…])`, and
  the function it returns once it stops: its release ends what a `load` that finished before it kept.

- [#266](https://github.com/parlajs/parla/pull/266) [`6088196`](https://github.com/parlajs/parla/commit/6088196288509c2fccad6c322150cc0d071bfa39) - refactor!: `direction(locale)` is now `textDirection(locale)`

  Rename the import: `import { textDirection } from '@parlajs/react'`.

### Patch Changes

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: `<ParlaLoad>` follows a changed `namespaces`, as React's does

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: a page no longer throws while Svelte holds a switch back

  A route's `parla.load` loads the locale on screen too.

- [#253](https://github.com/parlajs/parla/pull/253) [`d93e20a`](https://github.com/parlajs/parla/commit/d93e20a8850a086aee13712fae6f96b35e0cc8eb) - docs: the READMEs leave peer versions to the manifest
- Updated dependencies [[`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1), [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1), [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1), [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1), [`d98e381`](https://github.com/parlajs/parla/commit/d98e381ae122d42d3d48d14c7527bc9b72e63def), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491), [`6088196`](https://github.com/parlajs/parla/commit/6088196288509c2fccad6c322150cc0d071bfa39)]:
  - @parlajs/core@0.3.0

## 0.2.1

### Patch Changes

- [#227](https://github.com/parlajs/parla/pull/227) [`26c66c2`](https://github.com/parlajs/parla/commit/26c66c254e209bbdb9e287dada65f7412f323259) - docs: each adapter's pages live under `adapters/<framework>/`

- [#230](https://github.com/parlajs/parla/pull/230) [`d9eafe6`](https://github.com/parlajs/parla/commit/d9eafe635409581fc38a9a2ca3cbbbf5680df145) - fix: `ParlaLoad` shows no fallback for namespaces already downloaded

  It shows none where another instance of the catalog downloaded them.

- Updated dependencies [[`26c66c2`](https://github.com/parlajs/parla/commit/26c66c254e209bbdb9e287dada65f7412f323259), [`79cbbce`](https://github.com/parlajs/parla/commit/79cbbce0af1e3c83677df097b3134eca840453e1), [`9fdc0d6`](https://github.com/parlajs/parla/commit/9fdc0d62547824442e3ea5ac5bcb9d8c6ccf42cc), [`d9eafe6`](https://github.com/parlajs/parla/commit/d9eafe635409581fc38a9a2ca3cbbbf5680df145), [`f3af371`](https://github.com/parlajs/parla/commit/f3af371ae69a3ec9a2563daf08bde41587dbc41d), [`04e7d62`](https://github.com/parlajs/parla/commit/04e7d622c3bd983ddbe3e4290621b2e912009526), [`c1c5c14`](https://github.com/parlajs/parla/commit/c1c5c142eeee5595bebeffc6ba82eba710a1d3a1)]:
  - @parlajs/core@0.2.1

## 0.2.0

### Minor Changes

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: adapters no longer export `WrapRich`

  Import it from `@parlajs/core`, which an adapter needs only to write its own.

- [#196](https://github.com/parlajs/parla/pull/196) [`21f105f`](https://github.com/parlajs/parla/commit/21f105f7d7207509b1e453d598c9262586640cb3) - feat!: `createParla` checks the format of `catalog.js`

  Run `parla build` after upgrading; a `Catalog` written by hand needs `format: 1`. The runtime internals leave the public API: `createRuntime`, `Loader`, `MessageFactory`, `MessageModule`, `MessageRuntime`, `RuntimeOptions` and `SelectorValue` are no longer exported.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat: `pending` and `error` for a locale switch

  Both are on the instance and `useLocale()`: `pending` while a switch downloads, and `error` once one fails.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: remove `useParlaLoaded`

  Load in a route's loader or a `<ParlaLoad>`, then call `useParla`.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat: `<ParlaLoad namespaces>` loads a part of a page

  It loads all its namespaces at once.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: `t` is a plain object that follows the locale

  Solid: `t().ns.key()` becomes `t.ns.key()`. Vue: `t.value.ns.key()` becomes `t.ns.key()`. Svelte: `const messages = useParla([ns]); const t = $derived(await messages.t)` becomes `const { t } = await useParla([ns])`.

- [#203](https://github.com/parlajs/parla/pull/203) [`527f4ae`](https://github.com/parlajs/parla/commit/527f4ae2752f35e3363925e53170b8b001dcd210) - feat!: `@parlajs/svelte` needs Svelte 5.55.1

  It is the oldest Svelte that holds a switch back for data as the adapter's tests expect. Update Svelte to 5.55.1 or later.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: `<ParlaProvider {parla}>` replaces `setParla(parla)`

  It matches the other adapters.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat!: `useParla` is synchronous in Vue and Svelte

  Load first, in a route's loader or a `<ParlaLoad>`; otherwise `useParla` throws, naming what to load.
  Remove the `await` before `useParla`: Vue still compiles one, and keeps `setup` async. Neither
  `<Suspense>` in Vue nor `experimental.async` in Svelte is needed any longer.

### Patch Changes

- [#178](https://github.com/parlajs/parla/pull/178) [`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699) - feat: `@parlajs/core` ships its docs for coding agents

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- [#205](https://github.com/parlajs/parla/pull/205) [`ed63bc2`](https://github.com/parlajs/parla/commit/ed63bc2a084663b4ab65e94d4006820ff8820d6f) - fix: the packages that run in browsers state no Node range

  A strict-engines install on an older Node refused them.

- [#197](https://github.com/parlajs/parla/pull/197) [`2f88136`](https://github.com/parlajs/parla/commit/2f881360ac84f7e279845975389076dad663e9bd) - fix: an adapter warns of an instance from another copy of `@parlajs/core`

  Core no longer warns whenever two copies load, as in every Next.js app.

- [#209](https://github.com/parlajs/parla/pull/209) [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a) - docs: each package's `homepage` is its page on the docs site

  `parla --help` names `AGENTS.md` under `init`.

- Updated dependencies [[`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699), [`ed63bc2`](https://github.com/parlajs/parla/commit/ed63bc2a084663b4ab65e94d4006820ff8820d6f), [`21f105f`](https://github.com/parlajs/parla/commit/21f105f7d7207509b1e453d598c9262586640cb3), [`2f88136`](https://github.com/parlajs/parla/commit/2f881360ac84f7e279845975389076dad663e9bd), [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a), [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7), [`b3f14ca`](https://github.com/parlajs/parla/commit/b3f14cabe429aba4d20f822a0f1daf9abb84d3bb)]:
  - @parlajs/core@0.2.0

## 0.1.0

### Minor Changes

- [#46](https://github.com/parlajs/parla/pull/46) [`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5) - feat: initial release

### Patch Changes

- Updated dependencies [[`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5)]:
  - @parlajs/core@0.1.0
