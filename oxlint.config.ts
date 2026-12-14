import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig } from '@marcalexiei/oxlint-config/vitest';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig, typescriptConfig, nodeConfig],

  // `jsdoc` is off by default; only the tags this repo actually writes are checked.
  plugins: ['eslint', 'import', 'unicorn', 'typescript', 'jsdoc', 'node'],

  env: {
    node: true,
  },

  options: {
    // A rule on by default only warns, and a passing check is never read.
    denyWarnings: true,
    reportUnusedDisableDirectives: 'error',
    typeAware: true,
  },

  rules: {
    'jsdoc/check-tag-names': 'error',
    'jsdoc/empty-tags': 'error',
    'jsdoc/no-blank-blocks': 'error',

    // A module exports next to what it defines, so its shape reads top to bottom.
    'import/exports-last': 'off',

    // A required parameter still has to be passed, so an explicit `undefined` argument is not useless.
    'unicorn/no-useless-undefined': ['error', { checkArguments: false }],
  },

  overrides: [
    {
      files: ['tests/**/*.spec.ts'],
      ...vitestConfig,
      // Enabling `jest` alongside `vitest` reports every shared rule twice.
      plugins: ['vitest'],
      rules: {
        ...vitestConfig.rules,
        // The rule counts the `?.` and `??` that `noUncheckedIndexedAccess` forces.
        'vitest/no-conditional-in-test': 'off',
      },
    },
    {
      // The CLI reports to the terminal; that is its output.
      files: ['src/bin.ts', 'scripts/**'],
      rules: {
        'no-console': 'off',
      },
    },
  ],
});
