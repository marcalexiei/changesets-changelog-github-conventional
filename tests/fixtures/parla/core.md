# @parlajs/core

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

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: an instance nothing subscribes to takes 300 bytes less memory

  That is a tenth of it.

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: an instance's first `load` takes a fifth less time

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: the runtime is 52 bytes smaller gzipped

- [#269](https://github.com/parlajs/parla/pull/269) [`fe8f70f`](https://github.com/parlajs/parla/commit/fe8f70f596e9459ffbbd5da152ab0aa0d0fcaea1) - perf: a text param is written 13% faster

- [#252](https://github.com/parlajs/parla/pull/252) [`d98e381`](https://github.com/parlajs/parla/commit/d98e381ae122d42d3d48d14c7527bc9b72e63def) - docs: the READMEs cover every framework adapter

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: `matchLocale` and `direction` skip extension subtags without `Intl.Locale`

  They read no extension subtag as a script or region.

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: a failed load is tried again at the next call, not a second later

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: `matchLocale` matches `es_ES` to a supported `es-ES` before `es`

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: `:number` keeps every digit of a bigint, and a bigint option formats

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: a page no longer throws while Svelte holds a switch back

  A route's `parla.load` loads the locale on screen too.

- [#265](https://github.com/parlajs/parla/pull/265) [`8f67cff`](https://github.com/parlajs/parla/commit/8f67cff5a1f2dcdbdfacc6d750e5dea415f74491) - fix: a listener that throws stops no switch, nor the listeners after it

## 0.2.1

### Patch Changes

- [#227](https://github.com/parlajs/parla/pull/227) [`26c66c2`](https://github.com/parlajs/parla/commit/26c66c254e209bbdb9e287dada65f7412f323259) - docs: each adapter's pages live under `adapters/<framework>/`

- [#228](https://github.com/parlajs/parla/pull/228) [`79cbbce`](https://github.com/parlajs/parla/commit/79cbbce0af1e3c83677df097b3134eca840453e1) - docs: React's testing page, each example run by a spec

- [#229](https://github.com/parlajs/parla/pull/229) [`9fdc0d6`](https://github.com/parlajs/parla/commit/9fdc0d62547824442e3ea5ac5bcb9d8c6ccf42cc) - docs: Solid's testing page, each example run by a spec

- [#230](https://github.com/parlajs/parla/pull/230) [`d9eafe6`](https://github.com/parlajs/parla/commit/d9eafe635409581fc38a9a2ca3cbbbf5680df145) - docs: Svelte's testing page, each example run by a spec

- [#235](https://github.com/parlajs/parla/pull/235) [`f3af371`](https://github.com/parlajs/parla/commit/f3af371ae69a3ec9a2563daf08bde41587dbc41d) - docs: the testing pages show the code their specs run

- [#234](https://github.com/parlajs/parla/pull/234) [`04e7d62`](https://github.com/parlajs/parla/commit/04e7d622c3bd983ddbe3e4290621b2e912009526) - feat!: the Vue instance is a plugin, as Vue's guides have it

  Replace `<ParlaProvider :parla>` with `app.use(parla)`; in tests, `mount(…, { global: { plugins: [parla] } })`.

- [#231](https://github.com/parlajs/parla/pull/231) [`c1c5c14`](https://github.com/parlajs/parla/commit/c1c5c142eeee5595bebeffc6ba82eba710a1d3a1) - docs: Vue's testing page, each example run by a spec

## 0.2.0

### Minor Changes

- [#196](https://github.com/parlajs/parla/pull/196) [`21f105f`](https://github.com/parlajs/parla/commit/21f105f7d7207509b1e453d598c9262586640cb3) - feat!: `createParla` checks the format of `catalog.js`

  Run `parla build` after upgrading; a `Catalog` written by hand needs `format: 1`. The runtime internals leave the public API: `createRuntime`, `Loader`, `MessageFactory`, `MessageModule`, `MessageRuntime`, `RuntimeOptions` and `SelectorValue` are no longer exported.

- [#219](https://github.com/parlajs/parla/pull/219) [`a57acbc`](https://github.com/parlajs/parla/commit/a57acbc00b0600a779aabd25427428b21fa1c6b7) - feat: `pending` and `error` for a locale switch

  Both are on the instance and `useLocale()`: `pending` while a switch downloads, and `error` once one fails.

### Patch Changes

- [#178](https://github.com/parlajs/parla/pull/178) [`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699) - feat: `@parlajs/core` ships its docs for coding agents

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- [#205](https://github.com/parlajs/parla/pull/205) [`ed63bc2`](https://github.com/parlajs/parla/commit/ed63bc2a084663b4ab65e94d4006820ff8820d6f) - fix: the packages that run in browsers state no Node range

  A strict-engines install on an older Node refused them.

- [#197](https://github.com/parlajs/parla/pull/197) [`2f88136`](https://github.com/parlajs/parla/commit/2f881360ac84f7e279845975389076dad663e9bd) - fix: an adapter warns of an instance from another copy of `@parlajs/core`

  Core no longer warns whenever two copies load, as in every Next.js app.

- [#209](https://github.com/parlajs/parla/pull/209) [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a) - docs: each package's `homepage` is its page on the docs site

  `parla --help` names `AGENTS.md` under `init`.

- [#220](https://github.com/parlajs/parla/pull/220) [`b3f14ca`](https://github.com/parlajs/parla/commit/b3f14cabe429aba4d20f822a0f1daf9abb84d3bb) - perf: a locale switch is faster, and the runtime smaller

## 0.1.0

### Minor Changes

- [#46](https://github.com/parlajs/parla/pull/46) [`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5) - feat: initial release
