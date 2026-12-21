require('reflect-metadata');
const test = require('node:test');
const assert = require('node:assert/strict');
const { sanitizePostBlocks, isPostContentBlock } = require('../src/modules/posts/utils/post-html.util.ts');
const { inTransaction, transactionalRepository } = require('../src/common/utils/transaction.util.ts');
const { validate } = require('class-validator');
const { plainToInstance } = require('class-transformer');
const { CreateOfficeDto } = require('../src/modules/offices/dto/request/create-office.dto.ts');
const { CATEGORIES_SEED_DATA } = require('../src/database/seeds/data/posts.data.ts');
const { CreatePostCategoryDto } = require('../src/modules/posts/dto/request/create-post-category.dto.ts');
const { AdminPostQueryDto } = require('../src/modules/posts/dto/request/post-query.dto.ts');

test('admin posts accept section and category together and reject unknown sections', async () => {
  const categoryId = 'a3da8be5-519e-4459-930f-ea3bd1eaf15c';
  const options = { whitelist: true, forbidNonWhitelisted: true };
  const query = plainToInstance(AdminPostQueryDto, { section: 'news', categoryId });
  assert.deepEqual(await validate(query, options), []);
  query.section = 'unknown';
  const errors = await validate(query, options);
  assert.deepEqual(errors.map((e) => e.property), ['section']);
});

test('news-events is a bilingual root category accepted by the admin API', async () => {
  const matches = CATEGORIES_SEED_DATA.filter((category) => category.code === 'news-events');
  assert.equal(matches.length, 1);
  const { code, parentCode, ...category } = matches[0];
  assert.equal(parentCode, undefined);
  assert.equal(category.section, 'news');
  assert.equal(category.displayOrder, 0);
  assert.equal(category.hanziBadge, '闻');
  const labels = Object.fromEntries(category.translations.map((t) => [t.languageCode, [t.name, t.slug]]));
  assert.deepEqual(labels, {
    vi: ['Tin tức & Sự kiện', 'tin-tuc-su-kien'],
    'zh-CN': ['新闻与活动', 'news-events'],
  });
  const dto = plainToInstance(CreatePostCategoryDto, { ...category, parentId: null });
  assert.deepEqual(await validate(dto, { whitelist: true, forbidNonWhitelisted: true }), []);
});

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
