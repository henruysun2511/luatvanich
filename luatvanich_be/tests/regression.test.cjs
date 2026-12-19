require('reflect-metadata');
const test = require('node:test');
const assert = require('node:assert/strict');
const { sanitizePostBlocks, isPostContentBlock } = require('../src/modules/posts/utils/post-html.util.ts');
const { inTransaction, transactionalRepository } = require('../src/common/utils/transaction.util.ts');
const { validate } = require('class-validator');
const { plainToInstance } = require('class-transformer');
const { CreateOfficeDto } = require('../src/modules/offices/dto/request/create-office.dto.ts');
test('rich text block is sanitized before rendering', () => {
  const [block] = sanitizePostBlocks([{ type: 'richtext', html: '<p>Safe</p><script>bad()</script><img src="https://example.test/a.png" onerror="bad()">' }]);
  assert.match(block.html, /Safe/);
  assert.doesNotMatch(block.html, /script|onerror|bad\(\)/);
});
test('malformed blocks are rejected', () => {
  assert.equal(isPostContentBlock({ type: 'table', columns: ['a'], rows: [1] }), false);
  assert.equal(isPostContentBlock({ type: 'richtext', html: '<p>Text</p>' }), true);
});
test('transaction context selects transaction-scoped repository and resets', async () => {
  const base = { target: 'posts' };
  const scoped = { target: 'posts' };
  const source = { transaction: async (fn) => fn({ getRepository: () => scoped }) };
  await inTransaction(source, async () => {
    assert.equal(transactionalRepository(base), scoped);
  });
  assert.equal(transactionalRepository(base), base);
});
test('office DTO accepts null and zero but rejects invalid coordinates', async () => {
  const data = { code: 'office', phone: null, latitude: 0, longitude: 0, translations: [{ languageCode: 'vi', name: 'Office', address: 'Address' }] };
  assert.equal((await validate(plainToInstance(CreateOfficeDto, data))).length, 0);
  assert.notEqual((await validate(plainToInstance(CreateOfficeDto, { ...data, latitude: 91 }))).length, 0);
});
