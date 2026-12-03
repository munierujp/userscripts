import userscripts from 'eslint-plugin-userscripts'

export default [
  {
    files: ['dist/**/*.js'],
    languageOptions: { sourceType: 'script' },
    plugins: { userscripts },
    rules: userscripts.configs.recommended.rules
  }
]
