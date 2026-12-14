# @parlajs/format-icu

## 0.3.0

### 💥 Breaking changes

- ICU messages read as FormatJS reads them ([#257](https://github.com/parlajs/parla/pull/257) by [@marcalexiei](https://github.com/marcalexiei))

  - Quotes: `'#` only in a plural's case, `'>`, and a quote's `<`.
  - `#` in a select or a style inside a plural is text; a style's, as in `{n, number, ::.0#}`, failed the build.
  - U+200E, U+200F and U+0085 between arguments, types and cases, or ending a skeleton, are whitespace, where they failed the build.
  - Any private-use text is taken.
  - Tags: `<b.c>` and `<bé>` are tags; `<b c>`, `</b>` with no `<b>`, a `}` inside a tag, and a tag closed in another case fail the build; tags are read in each case's text alone, so `a <{n, plural, one {b} other {c}}> d` prints `a <b> d`.
  - A syntax error quotes the message where it is.
  - An unclosed quote fails the build, as does an empty style, as in `{n, number, }`. For `l'{n}`, write `l''{n}`.

### 🐛 Fixes

- An ICU selector with a key twice fails the build ([#257](https://github.com/parlajs/parla/pull/257) by [@marcalexiei](https://github.com/marcalexiei))

  So does an exact key FormatJS never matches, such as `=01`. `{g, select, a {A} a {B} other {C}}` printed both cases.

- `{n}` beside a plural of `n` with an offset prints `n` ([#257](https://github.com/parlajs/parla/pull/257) by [@marcalexiei](https://github.com/marcalexiei))

  It printed `n` minus the offset.

- Selects or plurals of one argument keep each one's text ([#257](https://github.com/parlajs/parla/pull/257) by [@marcalexiei](https://github.com/marcalexiei))

  Where their keys, types or offsets differed, a key only one had dropped the others'. They add only the variants a value reaches, but for a plural whose locale decides which case another's key reads.

## 0.2.0

### ✨ Features

- `@parlajs/core` ships its docs for coding agents ([#178](https://github.com/parlajs/parla/pull/178) by [@marcalexiei](https://github.com/marcalexiei))

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

### 🐛 Fixes

- The packages that run in browsers state no Node range ([#205](https://github.com/parlajs/parla/pull/205) by [@marcalexiei](https://github.com/marcalexiei))

  A strict-engines install on an older Node refused them.

### 📝 Docs

- Each package's `homepage` is its page on the docs site ([#209](https://github.com/parlajs/parla/pull/209) by [@marcalexiei](https://github.com/marcalexiei))

  `parla --help` names `AGENTS.md` under `init`.

## 0.1.0

### ✨ Features

- Initial release ([#46](https://github.com/parlajs/parla/pull/46) by [@marcalexiei](https://github.com/marcalexiei))
