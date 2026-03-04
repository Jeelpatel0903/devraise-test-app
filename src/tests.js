// src/tests.js — Basic tests for validator
const { validateUser, validateAge, isUsernameTaken } = require('./utils/validator');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch(e) {
    console.log(`  ❌ ${name}: ${e.message}`);
    failed++;
  }
}

function assert(condition, msg) {
  if (!condition) throw new Error(msg || 'Assertion failed');
}

console.log('\n🧪 Running tests...\n');

test('validateUser returns true for valid user', () => {
  assert(validateUser({ name: 'John', email: 'john@test.com' }) === true);
});

test('validateAge returns true for 25', () => {
  assert(validateAge(25) === true);
});

test('validateAge returns false for -1', () => {
  assert(validateAge(-1) === false);
});

test('isUsernameTaken returns true when username exists', () => {
  const list = [{ username: 'jeel' }, { username: 'test' }];
  assert(isUsernameTaken('jeel', list) === true);
});

test('isUsernameTaken returns false when username free', () => {
  const list = [{ username: 'jeel' }];
  assert(isUsernameTaken('nobody', list) === false);
});

console.log(`\n Results: ${passed} passed, ${failed} failed\n`);
