const { test } = require('node:test');
const assert = require('node:assert/strict');
const { assertMigrationHistorySafe } = require('../src/database/migration-cli');

test('refuses to run migrations on an existing schema with empty history', () => {
  assert.throws(() => assertMigrationHistorySafe(34, 0), /baseline manually/);
  assert.doesNotThrow(() => assertMigrationHistorySafe(0, 0));
  assert.doesNotThrow(() => assertMigrationHistorySafe(34, 1));
});
