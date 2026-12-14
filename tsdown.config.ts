import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts', 'src/bin.ts'],
  tsconfig: 'tsconfig.build.json',
  format: 'esm',
  platform: 'node',
  hash: false,
  dts: { generator: 'oxc' },
  // Inlined, as Changesets inlines valibot: neither is installed alongside the package.
  deps: {
    onlyBundle: ['valibot', 'conventional-commit-types'],
  },
  publint: true,
});
