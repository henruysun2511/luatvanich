import { Column, Entity, ManyToOne, JoinColumn, PrimaryColumn, Index } from 'typeorm';
import { LegalService } from './legal-service.entity';
import { LangCode } from '../../../common/enums/lang.enum';

/**
 * Bảng `service_translations` — Nội dung theo từng ngôn ngữ.
 * Khóa chính kép: (service_id, language_code).
 */
@Entity('service_translations')
export class LegalServiceTranslation {
  @PrimaryColumn({ name: 'service_id', type: 'uuid' })
  serviceId: string;

  @PrimaryColumn({ name: 'language_code', length: 10 })
  languageCode: LangCode;

  @ManyToOne(() => LegalService, (s) => s.translations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'service_id' })
  service: LegalService;

  @Column({ length: 200 })
  title: string;

  @Column({ unique: true, length: 220 })
  @Index('idx_service_translations_slug')
  slug: string;

  /** Mô tả ngắn (dùng cho listing, SEO description) */
  @Column({ type: 'text', nullable: true })
  excerpt?: string;

  /** Thẻ nhãn nghiệp vụ (ví dụ: ["Đối chiếu", "Bản ưu tiên", "Phụ lục"]) */
  @Column({ type: 'jsonb', nullable: true })
  tags?: string[] | null;

  /** 4-5 tình huống thực tế: "Bạn cần dịch vụ này khi..." */
  @Column({ name: 'when_needed_cases', type: 'jsonb', nullable: true })
  whenNeededCases?: string[] | null;

  /** Các đầu việc trong phạm vi dịch vụ (6 việc) */
  @Column({ name: 'scope_items', type: 'jsonb', nullable: true })
  scopeItems?: Array<{ hanzi?: string; title: string; desc: string }> | null;

  /** Các bước quy trình giải quyết vụ việc (4 bước) */
  @Column({ name: 'process_steps', type: 'jsonb', nullable: true })
  processSteps?: Array<{ step?: number; timeline?: string; hanzi?: string; title: string; desc: string }> | null;

  /** Các gói dịch vụ & biểu phí (3 gói) */
  @Column({ name: 'pricing_packages', type: 'jsonb', nullable: true })
  pricingPackages?: Array<{ name: string; hanzi?: string; isPopular?: boolean; features: string[] }> | null;

  /** Ví dụ đối chiếu điều khoản song ngữ & cảnh báo lệch */
  @Column({ name: 'comparison_example', type: 'jsonb', nullable: true })
  comparisonExample?: {
    title?: string;
    desc?: string;
    viTerm: string;
    viClause: string;
    viContent: string;
    zhTerm: string;
    zhClause: string;
    zhContent: string;
    flagLabel?: string;
    flagContent: string;
    note?: string;
  } | null;

  /** Danh sách câu hỏi thường gặp (FAQ) */
  @Column({ name: 'faq_items', type: 'jsonb', nullable: true })
  faqItems?: Array<{ question: string; answer: string }> | null;

  /** Nội dung HTML đầy đủ */
  @Column({ name: 'content_html', type: 'text', nullable: true })
  contentHtml?: string;

  /** SEO meta title */
  @Column({ name: 'meta_title', nullable: true, length: 70 })
  metaTitle?: string;

  /** SEO meta description */
  @Column({ name: 'meta_description', nullable: true, length: 160 })
  metaDescription?: string;

  /** Bản dịch đã hoàn thiện chưa */
  @Column({ name: 'is_complete', default: false })
  isComplete: boolean;

  @Column({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
