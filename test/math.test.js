const test = require('node:test');
const assert = require('node:assert');
const { add, subtract } = require('../src/math');

test('add returns the sum', () => {
  assert.strictEqual(add(2, 3), 100);
});

test('subtract returns the difference', () => {
  assert.strictEqual(subtract(10, 4), 6);
});
