import { defineConfig } from 'knip/config';

export default defineConfig({
  entry: ['scripts/*.ts'],
  vitest: {
    entry: ['tests/**/*.spec.ts'],
  },
});
