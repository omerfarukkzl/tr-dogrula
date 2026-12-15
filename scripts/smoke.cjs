// Runs the built CommonJS bundle on older Node versions without dev tooling.
const assert = require('node:assert');
const t = require('../dist/index.cjs');

assert.strictEqual(t.isTckn('10000000146'), true);
assert.strictEqual(t.isVkn('1234567890'), true);
assert.strictEqual(t.isIban(t.generateIban()), true);
assert.strictEqual(t.formatPhone('+905321234567'), '0532 123 45 67');
assert.strictEqual(t.validatePlate('34abc123').value.plate, '34 ABC 123');
console.log('smoke ok on node', process.version);
