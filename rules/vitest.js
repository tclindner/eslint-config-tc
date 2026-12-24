export default {
  rules: {
    'vitest/consistent-test-it': [
      'error',
      {
        fn: 'test',
        withinDescribe: 'test',
      },
    ],
    'vitest/no-alias-methods': 'error',
    'vitest/no-duplicate-hooks': 'error',
    'vitest/no-large-snapshots': 'error',
    'vitest/no-test-prefixes': 'error',
    'vitest/no-test-return-statement': 'error',
    'vitest/prefer-called-with': 'error',
    'vitest/prefer-hooks-on-top': 'error',
    'vitest/prefer-strict-equal': 'error',
    'vitest/prefer-to-contain': 'error',
    'vitest/prefer-to-have-length': 'error',
    'vitest/prefer-todo': 'error',
    'vitest/require-to-throw-message': 'error',
    'vitest/require-top-level-describe': 'error',
  },
};
