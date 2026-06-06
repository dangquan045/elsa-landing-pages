const isDev = process.env.NODE_ENV === 'development'

module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
  },
  parserOptions: {
    parser: '@babel/eslint-parser',
    requireConfigFile: false,
  },
  extends: ['@nuxtjs', 'plugin:nuxt/recommended', 'prettier'],
  plugins: [],
  // add your custom rules here
  rules: {
    'no-console': isDev ? 'off' : 'warn',
    'no-debugger': 'warn',
    'no-unused-vars': 'warn',
    'vue/no-multiple-template-root': 'off',
    'vue/no-v-model-argument': 'off',
  },
  ignorePatterns: ["static/*"]
}
