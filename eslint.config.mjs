import { munieru } from '@munierujp/eslint-config'

export default [
  ...munieru({ ts: true }),
  {
    files: ['index.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: {
      // The plugin intentionally emits a JavaScript URL for use as a bookmarklet.
      'sonarjs/code-eval': 'off',
      'unicorn/prefer-module': 'off'
    }
  }
]
