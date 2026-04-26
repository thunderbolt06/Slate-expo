module.exports = {
  extends: ['expo', 'prettier'],
  ignorePatterns: ['/dist/*', '/web-build/*', '/.expo/*'],
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
  },
};
