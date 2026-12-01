import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

/**
 * Bảng `seo_page_metas` — Cấu hình SEO song ngữ (VI / ZH-CN) cho từng trang công khai cố định.
 */
@Entity('seo_page_metas')
export class SeoPageMeta extends BaseEntity {
  /** Mã trang công khai (home, about, lawyers, legal-services, offices, posts) */
  @Column({ name: 'page_key', length: 100, unique: true })
  pageKey: string;

  @Column({ name: 'title_vi', type: 'varchar', length: 255, nullable: true })
  titleVi?: string | null;

  @Column({ name: 'title_zh', type: 'varchar', length: 255, nullable: true })
  titleZh?: string | null;

  @Column({ name: 'description_vi', type: 'text', nullable: true })
  descriptionVi?: string | null;

  @Column({ name: 'description_zh', type: 'text', nullable: true })
  descriptionZh?: string | null;

  @Column({ name: 'keywords_vi', type: 'jsonb', default: () => "'[]'" })
  keywordsVi: string[];

  @Column({ name: 'keywords_zh', type: 'jsonb', default: () => "'[]'" })
  keywordsZh: string[];

  @Column({ name: 'og_image', type: 'varchar', length: 500, nullable: true })
  ogImage?: string | null;

  @Column({ name: 'canonical_url', type: 'varchar', length: 500, nullable: true })
  canonicalUrl?: string | null;

  @Column({ name: 'no_index', type: 'boolean', default: false })
  noIndex: boolean;

  @Column({ name: 'no_follow', type: 'boolean', default: false })
  noFollow: boolean;
}
