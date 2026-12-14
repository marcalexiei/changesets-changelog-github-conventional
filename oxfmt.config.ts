import { defineConfig } from '@marcalexiei/oxfmt-config';

export default defineConfig({
  // The fixtures are Parla's changelogs as written, and the snapshots what `format` writes.
  ignorePatterns: ['pnpm-lock.yaml', 'tests/fixtures/**', 'tests/__snapshots__/**'],
});
