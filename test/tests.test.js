import {describe, test, expect} from '@jest/globals';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import eslintConfig from '../index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('eslint config tests', () => {
  describe('eslint config', () => {
    test('should be an array', () => {
      expect(Array.isArray(eslintConfig)).toBe(true);
    });

    test('array elements should be objects', () => {
      const configObjects = eslintConfig.filter((item) => typeof item === 'object' && item !== null);

      expect(configObjects.length).toBeGreaterThan(0);
      expect(configObjects.every((config) => typeof config === 'object')).toBe(true);
    });
  });

  describe('run eslint and make sure it runs', () => {
    test('eslint should run without failing', () => {
      const code = 'console.log("doh, I used the wrong quotes");\n';
      const rootDirectory = path.resolve(__dirname, '..');
      const eslintBin = path.join(rootDirectory, 'node_modules', 'eslint', 'bin', 'eslint.js');

      // Run ESLint in its own process. Plugins may `require()` ES modules, which Jest doesn't support on Node.js 22.
      const {stdout, stderr} = spawnSync(
        process.execPath,
        [eslintBin, '--stdin', '--stdin-filename', 'test-file.js', '--format', 'json'],
        {cwd: rootDirectory, input: code, encoding: 'utf8'},
      );

      // ESLint only writes JSON to stdout when it runs to completion
      if (!stdout) {
        throw new Error(`ESLint failed to run: ${stderr}`);
      }

      const expectedErrorLineNumber = 1;
      const expectedErrorColumnNumber = 1;
      const results = JSON.parse(stdout);
      const errorMessages = results[0].messages;
      const error = errorMessages[0];

      expect(error.ruleId).toStrictEqual('no-console');
      expect(error.line).toStrictEqual(expectedErrorLineNumber);
      expect(error.column).toStrictEqual(expectedErrorColumnNumber);
      expect(error.message).toStrictEqual('Unexpected console statement.');
    });
  });
});
