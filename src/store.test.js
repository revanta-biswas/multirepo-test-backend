'use strict';
const test = require('node:test');
const assert = require('node:assert');
const store = require('./store');

test('create computes the total', () => {
  const inv = store.create({ customerId: 'c1', lines: [{ description: 'a', qty: 2, price: 5 }] });
  assert.strictEqual(inv.total, 10);
});
