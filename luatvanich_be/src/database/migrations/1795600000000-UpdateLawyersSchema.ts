import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateLawyersSchema1795600000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TYPE lawyer_team_group ADD VALUE IF NOT EXISTS 'external_affairs';
      ALTER TABLE lawyer_translations ADD COLUMN IF NOT EXISTS highlights jsonb;
      ALTER TABLE lawyers DROP COLUMN IF EXISTS office_phone;
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE lawyers ADD COLUMN IF NOT EXISTS office_phone varchar(50);
      ALTER TABLE lawyer_translations DROP COLUMN IF EXISTS highlights;
    `);
  }
}
