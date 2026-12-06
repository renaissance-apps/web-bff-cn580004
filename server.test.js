const test = require('node:test');
const assert = require('node:assert');
const { info } = require('./server');

test('info names the service', () => {
  assert.strictEqual(info().service, 'web-bff-cn580004');
});
