import assert from 'node:assert/strict';
import {describe, test} from 'node:test';
import {ESLint} from 'eslint';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import eslintConfig from '../index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('eslint config tests', () => {
  describe('eslint config', () => {
    test('should be an array', () => {
      assert.ok(Array.isArray(eslintConfig));
    });

    test('array elements should be objects', () => {
      const configObjects = eslintConfig.filter((item) => typeof item === 'object' && item !== null);

      assert.ok(configObjects.length > 0);
      assert.ok(configObjects.every((config) => typeof config === 'object'));
    });
  });

  describe('run eslint and make sure it runs', () => {
    test('eslint should run without failing', async () => {
      const code = 'console.log("doh, I used the wrong quotes");\n';
      const expectedErrorLineNumber = 1;
      const expectedErrorColumnNumber = 1;
      const linter = new ESLint({
        overrideConfigFile: path.resolve(__dirname, '..', 'eslint.config.js'),
      });

      const results = await linter.lintText(code, {filePath: 'test-file.js'});
      const errorMessages = results[0].messages;
      const error = errorMessages[0];

      assert.equal(error.ruleId, 'no-console');
      assert.equal(error.line, expectedErrorLineNumber);
      assert.equal(error.column, expectedErrorColumnNumber);
      assert.equal(error.message, 'Unexpected console statement.');
    });
  });
});
