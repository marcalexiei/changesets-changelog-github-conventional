# @parlajs/format-mf2

## 0.2.0

### Patch Changes

- [#178](https://github.com/parlajs/parla/pull/178) [`8f0b6f0`](https://github.com/parlajs/parla/commit/8f0b6f0936f5cd9baca26af8935d6541a21a4699) - feat: `@parlajs/core` ships its docs for coding agents

  They are in `docs/`, and `parla init` points `AGENTS.md` at them.

- [#205](https://github.com/parlajs/parla/pull/205) [`ed63bc2`](https://github.com/parlajs/parla/commit/ed63bc2a084663b4ab65e94d4006820ff8820d6f) - fix: the packages that run in browsers state no Node range

  A strict-engines install on an older Node refused them.

- [#209](https://github.com/parlajs/parla/pull/209) [`3a5bca4`](https://github.com/parlajs/parla/commit/3a5bca4887a1e38df5fb4b53985500cfb98c619a) - docs: each package's `homepage` is its page on the docs site

  `parla --help` names `AGENTS.md` under `init`.

- [#200](https://github.com/parlajs/parla/pull/200) [`88294d8`](https://github.com/parlajs/parla/commit/88294d810bc5e8aa8c72f69e49d664af7300b6af) - fix: an MF2 error is a sentence saying what to write

  It shows the text around it, instead of a code and `-1`.

## 0.1.0

### Minor Changes

- [#46](https://github.com/parlajs/parla/pull/46) [`c2dde60`](https://github.com/parlajs/parla/commit/c2dde60ff01a77df078175c9974d6aa870e7a9c5) - feat: initial release
