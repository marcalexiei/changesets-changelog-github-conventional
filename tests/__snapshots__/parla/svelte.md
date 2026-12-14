# @parlajs/svelte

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

- `<ParlaLoad>` follows a changed `namespaces`, as React's does ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

- A page no longer throws while Svelte holds a switch back ([#265](https://github.com/parlajs/parla/pull/265) by [@marcalexiei](https://github.com/marcalexiei))

  A route's `parla.load` loads the locale on screen too.

### 📝 Docs

- The READMEs leave peer versions to the manifest ([#253](https://github.com/parlajs/parla/pull/253) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@parlajs/core@0.3.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcore%400.3.0)

## 0.2.1

### 🐛 Fixes

- `ParlaLoad` shows no fallback for namespaces already downloaded ([#230](https://github.com/parlajs/parla/pull/230) by [@marcalexiei](https://github.com/marcalexiei))

  It shows none where another instance of the catalog downloaded them.

### 📝 Docs

- Each adapter's pages live under `adapters/<framework>/` ([#227](https://github.com/parlajs/parla/pull/227) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@parlajs/core@0.2.1`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcore%400.2.1)

## 0.2.0

### 💥 Breaking changes

- Adapters no longer export `WrapRich` ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Import it from `@parlajs/core`, which an adapter needs only to write its own.

- `createParla` checks the format of `catalog.js` ([#196](https://github.com/parlajs/parla/pull/196) by [@marcalexiei](https://github.com/marcalexiei))

  Run `parla build` after upgrading; a `Catalog` written by hand needs `format: 1`. The runtime internals leave the public API: `createRuntime`, `Loader`, `MessageFactory`, `MessageModule`, `MessageRuntime`, `RuntimeOptions` and `SelectorValue` are no longer exported.

- Remove `useParlaLoaded` ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Load in a route's loader or a `<ParlaLoad>`, then call `useParla`.

- `t` is a plain object that follows the locale ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Solid: `t().ns.key()` becomes `t.ns.key()`. Vue: `t.value.ns.key()` becomes `t.ns.key()`. Svelte: `const messages = useParla([ns]); const t = $derived(await messages.t)` becomes `const { t } = await useParla([ns])`.

- `@parlajs/svelte` needs Svelte 5.55.1 ([#203](https://github.com/parlajs/parla/pull/203) by [@marcalexiei](https://github.com/marcalexiei))

  It is the oldest Svelte that holds a switch back for data as the adapter's tests expect. Update Svelte to 5.55.1 or later.

- `<ParlaProvider {parla}>` replaces `setParla(parla)` ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  It matches the other adapters.

- `useParla` is synchronous in Vue and Svelte ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Load first, in a route's loader or a `<ParlaLoad>`; otherwise `useParla` throws, naming what to load.
  Remove the `await` before `useParla`: Vue still compiles one, and keeps `setup` async. Neither
  `<Suspense>` in Vue nor `experimental.async` in Svelte is needed any longer.

### ✨ Features

- `pending` and `error` for a locale switch ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Both are on the instance and `useLocale()`: `pending` while a switch downloads, and `error` once one fails.

- `<ParlaLoad namespaces>` loads a part of a page ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  It loads all its namespaces at once.

- `@parlajs/core` ships its docs for coding agents ([#178](https://github.com/parlajs/parla/pull/178) by [@marcalexiei](https://github.com/marcalexiei))

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

### 🐛 Fixes

- The packages that run in browsers state no Node range ([#205](https://github.com/parlajs/parla/pull/205) by [@marcalexiei](https://github.com/marcalexiei))

  A strict-engines install on an older Node refused them.

- An adapter warns of an instance from another copy of `@parlajs/core` ([#197](https://github.com/parlajs/parla/pull/197) by [@marcalexiei](https://github.com/marcalexiei))

  Core no longer warns whenever two copies load, as in every Next.js app.

### 📝 Docs

- Each package's `homepage` is its page on the docs site ([#209](https://github.com/parlajs/parla/pull/209) by [@marcalexiei](https://github.com/marcalexiei))

  `parla --help` names `AGENTS.md` under `init`.

### 📦 Dependencies

- [`@parlajs/core@0.2.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcore%400.2.0)

## 0.1.0

### ✨ Features

- Initial release ([#46](https://github.com/parlajs/parla/pull/46) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@parlajs/core@0.1.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcore%400.1.0)
