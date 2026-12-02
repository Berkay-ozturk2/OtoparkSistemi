// ESLint (flat config) — temel kurallar. Biçimlendirme Prettier'a bırakılır.
// .js/.jsx: mevcut kod (tür denetimi yok). .ts/.tsx: typescript-eslint önerilen kuralları.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

const reactPlugins = {
  'react-hooks': reactHooks,
  'react-refresh': reactRefresh,
};

const reactRules = {
  ...reactHooks.configs.recommended.rules,
  'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
};

export default [
  // api.generated.ts otomatik üretilir (npm run gen:api-types); denetlenmez
  { ignores: ['dist/**', 'node_modules/**', 'public/**', 'scripts/**', 'src/types/api.generated.ts'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: reactPlugins,
    rules: {
      ...js.configs.recommended.rules,
      ...reactRules,
      // JSX içinde kullanılan bileşenler (React 17+ JSX dönüşümü) "kullanılmıyor" sayılmasın
      'no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^([A-Z_]|motion$)', argsIgnorePattern: '^(_|[A-Z])', ignoreRestSiblings: true },
      ],
    },
  },
  ...tseslint.configs.recommended.map((c) => ({ ...c, files: ['**/*.{ts,tsx}'] })),
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: reactPlugins,
    rules: {
      ...reactRules,
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
    },
  },
  {
    files: ['vite.config.js', 'eslint.config.js'],
    languageOptions: { globals: { ...globals.node } },
  },
];
