# @parlajs/core

## 0.3.0

### 💥 Breaking changes

- `@parlajs/core/adapter` holds what the adapters share ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  `@parlajs/core/app` holds what the adapters re-export.
  An adapter imports `checkInstance` and `parlaMessage` from `@parlajs/core/adapter`, and loads through
  its `loadShown`.

- `switchLocale` resolves `false` once a later switch took its place ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  Persist a locale only when `await switchLocale(locale)` is `true`.

- A switch loads only what is on screen ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  `useParla` and `<ParlaLoad>` retain what they show while it is shown.
  Code outside a framework that shows namespaces a component shows too calls `parla.retain([…])`, and
  the function it returns once it stops: its release ends what a `load` that finished before it kept.

- `direction(locale)` is now `textDirection(locale)` ([#266](https://github.com/parlajs/parla/pull/266) by [@marcalexiei](https://github.com/marcalexiei))

  Rename the import: `import { textDirection } from '@parlajs/react'`.

### 🐛 Fixes

- `matchLocale` and `direction` skip extension subtags without `Intl.Locale` ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  They read no extension subtag as a script or region.

- A failed load is tried again at the next call, not a second later ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

- `matchLocale` matches `es_ES` to a supported `es-ES` before `es` ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

- `:number` keeps every digit of a bigint, and a bigint option formats ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

- A page no longer throws while Svelte holds a switch back ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  A route's `parla.load` loads the locale on screen too.

- A listener that throws stops no switch, nor the listeners after it ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

### ⚡️ Performance

- An instance nothing subscribes to takes 300 bytes less memory ([#269](https://github.com/parlajs/parla/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

  That is a tenth of it.

- An instance's first `load` takes a fifth less time ([#269](https://github.com/parlajs/parla/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

- The runtime is 52 bytes smaller gzipped ([#269](https://github.com/parlajs/parla/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

- A text param is written 13% faster ([#269](https://github.com/parlajs/parla/pull/269) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- The READMEs cover every framework adapter ([#252](https://github.com/parlajs/parla/pull/252) by [@marcalexiei](https://github.com/marcalexiei))

## 0.2.1

### 💥 Breaking changes

- The Vue instance is a plugin, as Vue's guides have it ([#234](https://github.com/parlajs/parla/pull/234) by [@marcalexiei](https://github.com/marcalexiei))

  Replace `<ParlaProvider :parla>` with `app.use(parla)`; in tests, `mount(…, { global: { plugins: [parla] } })`.

### 📝 Docs

- Each adapter's pages live under `adapters/<framework>/` ([#227](https://github.com/parlajs/parla/pull/227) by [@marcalexiei](https://github.com/marcalexiei))

- React's testing page, each example run by a spec ([#228](https://github.com/parlajs/parla/pull/228) by [@marcalexiei](https://github.com/marcalexiei))

- Solid's testing page, each example run by a spec ([#229](https://github.com/parlajs/parla/pull/229) by [@marcalexiei](https://github.com/marcalexiei))

- Svelte's testing page, each example run by a spec ([#230](https://github.com/parlajs/parla/pull/230) by [@marcalexiei](https://github.com/marcalexiei))

- The testing pages show the code their specs run ([#235](https://github.com/parlajs/parla/pull/235) by [@marcalexiei](https://github.com/marcalexiei))

- Vue's testing page, each example run by a spec ([#231](https://github.com/parlajs/parla/pull/231) by [@marcalexiei](https://github.com/marcalexiei))

## 0.2.0

### 💥 Breaking changes

- `createParla` checks the format of `catalog.js` ([#196](https://github.com/parlajs/parla/pull/196) by [@marcalexiei](https://github.com/marcalexiei))

  Run `parla build` after upgrading; a `Catalog` written by hand needs `format: 1`. The runtime internals leave the public API: `createRuntime`, `Loader`, `MessageFactory`, `MessageModule`, `MessageRuntime`, `RuntimeOptions` and `SelectorValue` are no longer exported.

### ✨ Features

- `pending` and `error` for a locale switch ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Both are on the instance and `useLocale()`: `pending` while a switch downloads, and `error` once one fails.

- `@parlajs/core` ships its docs for coding agents ([#178](https://github.com/parlajs/parla/pull/178) by [@marcalexiei](https://github.com/marcalexiei))

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

### 🐛 Fixes

- The packages that run in browsers state no Node range ([#205](https://github.com/parlajs/parla/pull/205) by [@marcalexiei](https://github.com/marcalexiei))

  A strict-engines install on an older Node refused them.

- An adapter warns of an instance from another copy of `@parlajs/core` ([#197](https://github.com/parlajs/parla/pull/197) by [@marcalexiei](https://github.com/marcalexiei))

  Core no longer warns whenever two copies load, as in every Next.js app.

### ⚡️ Performance

- A locale switch is faster, and the runtime smaller ([#220](https://github.com/parlajs/parla/pull/220) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Each package's `homepage` is its page on the docs site ([#209](https://github.com/parlajs/parla/pull/209) by [@marcalexiei](https://github.com/marcalexiei))

  `parla --help` names `AGENTS.md` under `init`.

## 0.1.0

### ✨ Features

- Initial release ([#46](https://github.com/parlajs/parla/pull/46) by [@marcalexiei](https://github.com/marcalexiei))
