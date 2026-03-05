import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import svelteParser from 'svelte-eslint-parser';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser }
  },
  tseslint.configs.recommended,
  {
    files: [
      '**/*.svelte',
      '*.svelte',
      // Need to specify the file extension for Svelte 5 with rune symbols
      '**/*.svelte.js',
      '*.svelte.js',
      '**/*.svelte.ts',
      '*.svelte.ts',
    ],
    languageOptions: {
      parser: svelteParser,
    },
  },
  globalIgnores([
    '.DS_Store',
    'node_modules',
    'build',
    '.svelte-kit',
    'package',
    '.env',
    '.env.*',
    '!.env.example',
  ])
]);
