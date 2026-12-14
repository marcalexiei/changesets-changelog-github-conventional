# @parlajs/x18n-plugin

## 0.3.0

### 💥 Breaking changes

- Only `parla check --unused` reports unused messages ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  No build cuts them.
  Drop `usage.prune` and run `parla check --unused`, which needs `usage`: `check` and `build` no longer warn `unused-key`. `build()` takes `unused: true` in place of `usage: true`. A namespace read where the scan cannot follow is reported as `unfollowed-read`, whose `level` is `'info'`.

- `scanUsages` and `frozenReads` return promises ([#268](https://github.com/parlajs/parla/pull/268) by [@marcalexiei](https://github.com/marcalexiei))

  Both come from `@parlajs/compiler/usage`: await them.

- X18n reports unused messages but deletes none ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  List each `parla.config.ts` in x18n's `usage.include`: its scan keeps the messages, and `parla-config-unscanned` errs where it is left out.

### ✨ Features

- The usage scan reads `.astro` files with Astro's compiler ([#268](https://github.com/parlajs/parla/pull/268) by [@marcalexiei](https://github.com/marcalexiei))

  It comes through `astro` 7.3 or later, an optional peer: with an older one or none, what each names counts as read, and `missing-parser` warns.

- The usage scan reads `.svelte` files with `svelte/compiler` ([#268](https://github.com/parlajs/parla/pull/268) by [@marcalexiei](https://github.com/marcalexiei))

  It is an optional peer: without it, what each names counts as read, and `missing-parser` (x18n: `parla-missing-parser`) warns.

- The usage scan reads `.vue` files with `vue/compiler-sfc` ([#268](https://github.com/parlajs/parla/pull/268) by [@marcalexiei](https://github.com/marcalexiei))

  It is an optional peer: without it, what each names counts as read, and `missing-parser` warns.

### 🐛 Fixes

- `parla-unloaded-namespace` takes no `{ [name]: […] }` for a `namespaces` option ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

- The usage scan follows more of the ways a namespace is loaded ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  It follows one loaded by a dropped `load`, a `namespaces` prop or option, or a list built elsewhere. It reads no key from a React hook's dependency array, and skips a `.load` on an installed package that depends on no Parla package, `yaml.load(text)`.

- The usage scan reads more of Vue, Svelte and Astro templates ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

- The usage scan keeps whole more namespaces ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  It keeps whole one passed on through `arguments`, imported by `import x = require(…)`, loaded by `createRequire`, or named with another extension or a query, and reads a file nested too deeply to scan as one it cannot parse.

- X18n reads `t.ns.key.bind(…)` as `key` ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  It reads `.cjs`, `.cts` and other files as `parla check --unused` does, and its check finishes past a file nested too deeply to scan.

- A namespace the scan cannot follow counts every key as used ([#264](https://github.com/parlajs/parla/pull/264) by [@marcalexiei](https://github.com/marcalexiei))

  So x18n reports and deletes none of them.

### 📝 Docs

- The READMEs cover every framework adapter ([#252](https://github.com/parlajs/parla/pull/252) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@parlajs/compiler@0.4.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcompiler%400.4.0)

## 0.2.1

### 📦 Dependencies

- [`@parlajs/compiler@0.3.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcompiler%400.3.0)

## 0.2.0

### 💥 Breaking changes

- Remove `useParlaLoaded` ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  Load in a route's loader or a `<ParlaLoad>`, then call `useParla`.

### ✨ Features

- The `parla-unloaded-namespace` check ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  It warns of a namespace a Vue or Svelte `useParla` reads and no code loads.

- `@parlajs/core` ships its docs for coding agents ([#178](https://github.com/parlajs/parla/pull/178) by [@marcalexiei](https://github.com/marcalexiei))

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- The `parla-frozen-namespace` check ([#219](https://github.com/parlajs/parla/pull/219) by [@marcalexiei](https://github.com/marcalexiei))

  It warns of a namespace read once from a Solid, Svelte or Vue `t`, which keeps the first locale.

- `usage` in the config reports unused messages as `unused-key` ([#211](https://github.com/parlajs/parla/pull/211) by [@marcalexiei](https://github.com/marcalexiei))

  With `prune`, `parla build` leaves them out of the chunks.

### 📝 Docs

- Each package's `homepage` is its page on the docs site ([#209](https://github.com/parlajs/parla/pull/209) by [@marcalexiei](https://github.com/marcalexiei))

  `parla --help` names `AGENTS.md` under `init`.

### 📦 Dependencies

- [`@parlajs/compiler@0.2.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcompiler%400.2.0)

## 0.1.0

### ✨ Features

- Initial release ([#46](https://github.com/parlajs/parla/pull/46) by [@marcalexiei](https://github.com/marcalexiei))

### 📦 Dependencies

- [`@parlajs/compiler@0.1.0`](https://github.com/parlajs/parla/releases/tag/%40parlajs%2Fcompiler%400.1.0)
