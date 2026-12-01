import { Column, Entity, ManyToOne, JoinColumn, PrimaryColumn, Index } from 'typeorm';
import { Post } from './post.entity';
import { LangCode } from '../../../common/enums/lang.enum';

export type PostContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'richtext'; html: string }
  | { type: 'image'; url: string; caption?: string }
  | { type: 'checklist'; items: string[] }
  | { type: 'pullquote'; text: string }
  | { type: 'callout'; variant: 'legal' | 'disclaimer'; title: string; text: string }
  | {
      type: 'bilingual';
      vi: { no: string; title: string; text: string };
      zh: { no: string; title: string; text: string };
      flag?: string;
    }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | { type: 'steps'; items: { title: string; desc: string }[] };

/**
 * Bảng `post_translations` — Nội dung chi tiết bài viết theo từng ngôn ngữ.
 * Khóa chính kép: (post_id, language_code).
 */
@Entity('post_translations')
@Index('uq_post_translations_slug_lang', ['languageCode', 'slug'], { unique: true })
export class PostTranslation {
  @PrimaryColumn({ name: 'post_id', type: 'uuid' })
  postId: string;

  @PrimaryColumn({ name: 'language_code', length: 10 })
  languageCode: LangCode;

  @ManyToOne(() => Post, (p) => p.translations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'post_id' })
  post: Post;

  /** Tiêu đề bài viết */
  @Column({ length: 300 })
  title: string;

  /** Đường dẫn tĩnh SEO duy nhất theo ngôn ngữ */
  @Column({ length: 320 })
  slug: string;

  /** Tóm tắt ngắn mở đầu bài viết */
  @Column({ type: 'text', nullable: true })
  summary?: string | null;

  /** Nội dung chi tiết bài viết (Rich Text / HTML) */
  @Column({ name: 'content_html', type: 'text' })
  contentHtml: string;

  /** Nội dung cấu trúc dạng Block Builder (JSONB) */
  @Column({ name: 'content_blocks', type: 'jsonb', nullable: true })
  contentBlocks?: PostContentBlock[] | null;

  /** Thời gian đọc ước tính (phút) */
  @Column({ name: 'reading_time_minutes', type: 'int', nullable: true })
  readingTimeMinutes?: number | null;

  /** SEO meta title */
  @Column({ name: 'meta_title', type: 'varchar', nullable: true, length: 70 })
  metaTitle?: string | null;

  /** SEO meta description */
  @Column({ name: 'meta_description', type: 'varchar', nullable: true, length: 160 })
  metaDescription?: string | null;

  /** Đánh dấu bản dịch đã hoàn thiện hay chưa */
  @Column({ name: 'is_complete', default: false })
  isComplete: boolean;

  @Column({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
