import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

/**
 * Bảng `seo_configs` — Lưu cấu hình SEO tổng thể (global, schema, robots) dưới dạng JSONB.
 */
@Entity('seo_configs')
export class SeoConfig extends BaseEntity {
  /** Mã khối cấu hình SEO (global | schema | robots) */
  @Column({ name: 'config_key', length: 100, unique: true })
  configKey: string;

  /** Dữ liệu JSONB của khối cấu hình SEO */
  @Column({ type: 'jsonb' })
  value: Record<string, any>;

  /** Mô tả ngắn gọn */
  @Column({ type: 'varchar', length: 255, nullable: true })
  description?: string | null;
}
