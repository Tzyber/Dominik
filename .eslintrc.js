/**
 * .eslint.js
 *
 * ESLint configuration file.
 */

module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'standard',
    '@vue/eslint-config-typescript',
    './.eslintrc-auto-import.json',
    // Hinzufügen für striktere, typsichere Regeln
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
  ],
  // parserOptions hinzufügen, um typsicheres Linting zu ermöglichen
  parserOptions: {
    project: ['./tsconfig.json', './tsconfig.node.json'],
    extraFileExtensions: ['.vue'],
  },
  rules: {
    'no-void': 'off',
    'comma-dangle': ['error', {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'only-multiline',
    }],
    'arrow-parens': ['error', 'as-needed'],
    'space-before-function-paren': [
      'error',
      {
        anonymous: 'always',
        named: 'always',
        asyncArrow: 'always',
      },
    ],
    'multiline-ternary': 'off',
    'vue/attributes-order': ['error', {
      alphabetical: true,
    }],
    'vue/singleline-html-element-content-newline': 'off',
    'vue/multiline-html-element-content-newline': 'off',
    'vue/max-attributes-per-line': ['error', {
      singleline: 4,
      multiline: 1,
    }],
    'vue/multi-word-component-names': 'off',
    // Regel so ändern, dass nur mit _ beginnende Variablen ignoriert werden
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    // Optional: Regel für explizite Rückgabetypen hinzufügen
    // Verbessert die Lesbarkeit für Sie und den KI-Assistenten
    '@typescript-eslint/explicit-function-return-type': 'warn',
  },
  overrides: [
    {
      files: ['*.vue'],
      parser: 'vue-eslint-parser',
      parserOptions: {
        parser: '@typescript-eslint/parser',
        project: ['./tsconfig.json', './tsconfig.node.json'],
        extraFileExtensions: ['.vue'],
        // Wichtig für Vue 3 mit Script Setup
        ecmaFeatures: {
          jsx: true,
        },
      },
      rules: {
        indent: 'off',
        'vue/script-indent': ['error', 2, {
          baseIndent: 1,
          switchCase: 1,
          ignores: [],
        }],
      },
    },
  ],
}
