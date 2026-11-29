import { defineConfig } from 'oxfmt';

export default defineConfig({
  tabWidth: 2,
  semi: true,
  useTabs: false,
  singleQuote: true,
  bracketSpacing: true,
  trailingComma: 'none',
  printWidth: 100,
  sortPackageJson: false,
  ignorePatterns: ['tests/sveltekit/**']
});
