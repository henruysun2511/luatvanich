import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSeoTables1795700000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS seo_configs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        config_key VARCHAR(100) UNIQUE NOT NULL,
        value JSONB NOT NULL,
        description VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      );

      CREATE TABLE IF NOT EXISTS seo_page_metas (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        page_key VARCHAR(100) UNIQUE NOT NULL,
        title_vi VARCHAR(255),
        title_zh VARCHAR(255),
        description_vi TEXT,
        description_zh TEXT,
        keywords_vi JSONB NOT NULL DEFAULT '[]'::jsonb,
        keywords_zh JSONB NOT NULL DEFAULT '[]'::jsonb,
        og_image VARCHAR(500),
        canonical_url VARCHAR(500),
        no_index BOOLEAN NOT NULL DEFAULT FALSE,
        no_follow BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      );
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS seo_page_metas CASCADE;
      DROP TABLE IF EXISTS seo_configs CASCADE;
    `);
  }
}
