import { fileURLToPath } from 'node:url'
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import {
  defineConfig,
  includeIgnoreFile
} from 'eslint/config'
import importNewlines from 'eslint-plugin-import-newlines'
import importX from 'eslint-plugin-import-x'
import jsdoc from 'eslint-plugin-jsdoc'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import tsdoc from 'eslint-plugin-tsdoc'
import unicorn from 'eslint-plugin-unicorn'
import { neostandard } from 'neostandard'
import tseslint from 'typescript-eslint'

const gitignore = fileURLToPath(new URL('.gitignore', import.meta.url))

export default defineConfig([
  includeIgnoreFile(gitignore, { gitignoreResolution: true }),
  ...neostandard({ ts: true }),
  {
    files: ['**/*.{js,cjs,mjs,ts,cts,mts}'],
    extends: [
      comments.recommended,
      regexp.configs['flat/recommended'],
      sonarjs.configs.recommended,
      unicorn.configs.recommended
    ],
    plugins: {
      import: importX,
      'import-newlines': importNewlines
    },
    rules: {
      'import/order': ['error', { alphabetize: { order: 'asc', caseInsensitive: true } }],
      'import-newlines/enforce': ['error', { items: 1, semi: false }],
      'sonarjs/no-duplicate-string': 'off',
      'unicorn/better-regex': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/name-replacements': 'off',
      'unicorn/no-array-callback-reference': 'error',
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      'unicorn/no-for-each': 'off',
      'unicorn/no-useless-undefined': 'off',
      'unicorn/numeric-separators-style': 'off',
      'unicorn/prefer-query-selector': 'off',
      'unicorn/prefer-spread': 'off',
      'unicorn/single-line-block-comment-style': 'off',
      'unicorn/switch-case-braces': ['error', 'avoid']
    }
  },
  {
    files: ['**/*.{js,cjs,mjs}'],
    extends: [jsdoc.configs['flat/recommended']]
  },
  {
    files: ['**/*.{ts,mts,cts}'],
    extends: [tseslint.configs.recommendedTypeCheckedOnly],
    languageOptions: { parserOptions: { projectService: true } },
    plugins: { tsdoc },
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['error', {
        allowExpressions: true,
        allowHigherOrderFunctions: true,
        allowTypedFunctionExpressions: true,
        allowDirectConstAssertionInArrowFunctions: true
      }],
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-redeclare': 'error',
      'tsdoc/syntax': 'warn'
    }
  },
  {
    files: ['index.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: {
      // The plugin intentionally emits a JavaScript URL for use as a bookmarklet.
      'sonarjs/code-eval': 'off',
      'unicorn/prefer-module': 'off'
    }
  }
])
