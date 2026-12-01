import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropLegacyFaqsAndPartnersTables1795800000000
  implements MigrationInterface
{
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS faq_translations CASCADE;
      DROP TABLE IF EXISTS faqs CASCADE;
      DROP TABLE IF EXISTS partners CASCADE;
    `);
  }

  async down(_queryRunner: QueryRunner): Promise<void> {
    // Các bảng legacy đã được thay thế bằng site_settings (about_faqs, home_honors)
  }
}
