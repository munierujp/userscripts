import { munieru } from '@munierujp/eslint-config'
import { globalIgnores } from 'eslint/config'

export default [
  globalIgnores(['dist/', 'scripts/**/*.js']),
  ...munieru({ ts: true }),
  {
    files: ['src/**/*.ts'],
    rules: {
      // Userscripts run in IIFE bundles, which cannot use top-level await.
      'unicorn/prefer-top-level-await': 'off'
    }
  }
]
