import { MigrationInterface, QueryRunner } from 'typeorm';

const previousText = 'Thuê địa điểm hoạt động';
const updatedText =
  'Làm visa, công văn nhập cảnh, thẻ tạm trú, Giấy phép lao động,…';

const updateScopeItem = `
  UPDATE site_settings
  SET value = jsonb_set(value, '{scope,vi,8}', to_jsonb($1::text), false),
      updated_at = NOW()
  WHERE setting_key = 'home_services'
    AND deleted_at IS NULL
    AND value #>> '{scope,vi,8}' = $2
`;

export class UpdateHomeServiceScopeVisa1796100000000
  implements MigrationInterface
{
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(updateScopeItem, [updatedText, previousText]);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(updateScopeItem, [previousText, updatedText]);
  }
}
