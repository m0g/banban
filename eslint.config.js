import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';

export default [
  { ignores: ['build/', '.svelte-kit/', 'src/lib/server/generated/', 'storage/', 'data/'] },
  js.configs.recommended,
  ...svelte.configs.recommended,
  prettier,
  ...svelte.configs.prettier,
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  // The app is always served from the root of its domain
  { rules: { 'svelte/no-navigation-without-resolve': 'off' } }
];
