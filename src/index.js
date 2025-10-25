const { sum } = require('./sum');

function main() {
  const a = 2;
  const b = 3;
  const result = sum(a, b);
  console.log(`Hello from Node! ${a} + ${b} = ${result}`);
}

if (require.main === module) {
  main();
}

module.exports = { main };
