import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

/**
 * Bảng `site_settings` — Lưu trữ toàn bộ cấu hình giao diện và nội dung website dưới dạng JSONB.
 */
@Entity('site_settings')
export class SiteSetting extends BaseEntity {
  /** Mã định danh duy nhất của khối cấu hình (VD: site_info, home_hero, about_mission) */
  @Column({ length: 100, unique: true, name: 'setting_key' })
  settingKey: string;

  /** Phân nhóm cấu hình (site, layout, home, about) */
  @Column({ length: 50, name: 'setting_group' })
  @Index('idx_site_settings_group')
  settingGroup: string;

  /** Dữ liệu JSONB của khối cấu hình */
  @Column({ type: 'jsonb' })
  value: Record<string, any>;

  /** Mô tả ngắn gọn mục đích của khối cấu hình */
  @Column({ type: 'varchar', length: 255, nullable: true })
  description?: string | null;
}
