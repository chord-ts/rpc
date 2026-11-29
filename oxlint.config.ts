import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['typescript', 'unicorn', 'oxc'],
  categories: {
    correctness: 'error'
  },
  env: {
    browser: true,
    node: true,
    es2024: true
  },
  ignorePatterns: [
    'dist/**',
    'coverage/**',
    'node_modules/**',
    'src/v1/**',
    'tests/**',
    'docs/**',
    'design/examples/**'
  ]
});
