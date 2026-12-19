const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021 },
  }).outputText, filename);
};
const { postFormSchema } = require('../src/features/posts/schemas/post.schema.ts');
const { postCategoryFormSchema } = require('../src/features/posts/schemas/post-category.schema.ts');
const { officeFormSchema } = require('../src/features/offices/schemas/office.schema.ts');
const { extractCloudinaryKey } = require('../src/features/media/utils/cloudinary.util.ts');
const id = 'a3da8be5-519e-4459-930f-ea3bd1eaf15c';
const translation = { languageCode: 'vi', title: 'Bai viet', contentHtml: '<p>Noi dung</p>', summary: null, metaTitle: null, metaDescription: null, contentBlocks: null };
test('optional post translation fields may be null', () => {
  assert.equal(postFormSchema.safeParse({ categoryId: id, translations: [translation] }).success, true);
});
test('invalid post slug and malformed blocks are rejected', () => {
  for (const invalid of [{ slug: 'bad slug' }, { contentBlocks: [{ type: 'table', rows: 12 }] }]) {
    assert.equal(postFormSchema.safeParse({ categoryId: id, translations: [{ ...translation, ...invalid }] }).success, false);
  }
});
test('post category without description is accepted', () => {
  assert.equal(postCategoryFormSchema.safeParse({ section: 'news', translations: [{ languageCode: 'vi', name: 'Tin tuc', description: null }] }).success, true);
});
test('office fields clear to null and zero coordinates survive', () => {
  const data = { code: 'office', phone: null, imageUrl: null, latitude: 0, longitude: 0, translations: [{ languageCode: 'vi', name: 'Office', address: 'Address', workingHours: null, description: null }] };
  const parsed = officeFormSchema.parse(data);
  assert.equal(parsed.latitude, 0);
  assert.equal(parsed.imageUrl, null);
  assert.equal(officeFormSchema.safeParse({ ...data, latitude: 91 }).success, false);
});
test('S3 keys include extension and only match configured bucket', () => {
  process.env.NEXT_PUBLIC_S3_PUBLIC_URL = 'https://storage.example.test/public';
  assert.equal(extractCloudinaryKey('https://storage.example.test/public/posts/abc.webp'), 'posts/abc.webp');
  assert.equal(extractCloudinaryKey('https://other.example.test/public/posts/abc.webp'), null);
});
