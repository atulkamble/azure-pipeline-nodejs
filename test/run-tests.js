const assert = require('assert');
const { sum } = require('../src/sum');

function testSum() {
  assert.strictEqual(sum(2, 3), 5, '2 + 3 should equal 5');
  assert.strictEqual(sum(-1, 1), 0, '-1 + 1 should equal 0');
  assert.strictEqual(sum('4', '6'), 10, 'string numbers should work');
}

try {
  testSum();
  console.log('All tests passed ✔');
  process.exit(0);
} catch (err) {
  console.error('Test failed:', err.message);
  process.exit(1);
}
