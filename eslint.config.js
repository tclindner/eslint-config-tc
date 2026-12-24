import config from './index.js';

export default [
  ...config,
  {
    files: ['**/*.js', '**/*.ts'],
    rules: {
      // ESM requires .js extensions for this repo
      'import-x/extensions': 'off',
      'import-x/no-extraneous-dependencies': 'off',
      // Needs Jest to be installed, and this repo doesn't use it
      'jest/no-deprecated-functions': 'off',
    },
  },
];
