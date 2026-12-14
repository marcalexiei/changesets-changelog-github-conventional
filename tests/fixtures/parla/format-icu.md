# @parlajs/format-icu

## 0.3.0

### Minor Changes

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix!: ICU messages read as FormatJS reads them

  - Quotes: `'#` only in a plural's case, `'>`, and a quote's `<`.
  - `#` in a select or a style inside a plural is text; a style's, as in `{n, number, ::.0#}`, failed the build.
  - U+200E, U+200F and U+0085 between arguments, types and cases, or ending a skeleton, are whitespace, where they failed the build.
  - Any private-use text is taken.
  - Tags: `<b.c>` and `<bé>` are tags; `<b c>`, `</b>` with no `<b>`, a `}` inside a tag, and a tag closed in another case fail the build; tags are read in each case's text alone, so `a <{n, plural, one {b} other {c}}> d` prints `a <b> d`.
  - A syntax error quotes the message where it is.
  - An unclosed quote fails the build, as does an empty style, as in `{n, number, }`. For `l'{n}`, write `l''{n}`.

### Patch Changes

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: an ICU selector with a key twice fails the build

  So does an exact key FormatJS never matches, such as `=01`. `{g, select, a {A} a {B} other {C}}` printed both cases.

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: `{n}` beside a plural of `n` with an offset prints `n`

  It printed `n` minus the offset.

- [#257](https://github.com/parlajs/parla/pull/257) [`afce6f8`](https://github.com/parlajs/parla/commit/afce6f825abcb147d07aa3e4ba758182e904d6d6) - fix: selects or plurals of one argument keep each one's text

  Where their keys, types or offsets differed, a key only one had dropped the others'. They add only the variants a value reaches, but for a plural whose locale decides which case another's key reads.

## 0.2.0

### Patch Changes

- [#178](https://github.com/parlajs/parla/pull/178) [`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699) - feat: `@parlajs/core` ships its docs for coding agents

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- [#205](https://github.com/parlajs/parla/pull/205) [`ed63bc2`](https://github.com/parlajs/parla/commit/ed63bc2a084663b4ab65e94d4006820ff8820d6f) - fix: the packages that run in browsers state no Node range

  A strict-engines install on an older Node refused them.

- [#209](https://github.com/parlajs/parla/pull/209) [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a) - docs: each package's `homepage` is its page on the docs site

  `parla --help` names `AGENTS.md` under `init`.

## 0.1.0

### Minor Changes

- [#46](https://github.com/parlajs/parla/pull/46) [`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5) - feat: initial release
