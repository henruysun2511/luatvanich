import { Column, Entity, OneToMany, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { LegalServiceTranslation } from './legal-service-translation.entity';
import { ContentStatus } from '../../../common/enums/content-status.enum';
import { PracticeArea } from '../../practice-areas/entities/practice-area.entity';

/**
 * Bảng `services` — Dữ liệu dùng chung mọi ngôn ngữ.
 * Nội dung văn bản theo ngôn ngữ nằm ở bảng `service_translations`.
 */
@Entity('services')
export class LegalService extends BaseEntity {
  /** Lĩnh vực pháp lý cha (FK tới bảng practice_areas) */
  @Column({ name: 'practice_area_id', type: 'uuid', nullable: true })
  @Index('idx_services_practice_area_id')
  practiceAreaId?: string;

  @ManyToOne(() => PracticeArea, (pa) => pa.services, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'practice_area_id' })
  practiceArea?: PracticeArea;

  /** Thứ tự hiển thị (kéo thả reorder) */
  @Column({ name: 'display_order', type: 'int', default: 0 })
  displayOrder: number;

  /** Trạng thái nội dung */
  @Column({ type: 'enum', enum: ContentStatus, default: ContentStatus.DRAFT })
  status: ContentStatus;

  /** Thời điểm đặt lịch xuất bản */
  @Column({ name: 'publish_at', type: 'timestamptz', nullable: true })
  publishAt?: Date;

  /** URL ảnh đại diện dịch vụ (Cloudinary) */
  @Column({ name: 'cover_image_url', nullable: true })
  coverImageUrl?: string;

  /** JSON Puck page-builder cho trang chi tiết dịch vụ */
  @Column({ name: 'content_json', type: 'jsonb', nullable: true })
  contentJson?: object;

  /** Hiển thị trên trang chủ */
  @Column({ name: 'is_featured', default: false })
  isFeatured: boolean;

  /** Chữ Hán đại diện đơn lẻ (ví dụ: 投, 约, 诉, 债, 劳, 并) */
  @Column({ name: 'hanzi_badge', length: 10, nullable: true })
  hanziBadge?: string;

  /** Thời gian ước tính hoàn thành (ví dụ: 3 – 7 ngày, 30 – 60 ngày) */
  @Column({ name: 'duration_estimate', type: 'varchar', length: 100, nullable: true })
  durationEstimate?: string | null;

  /** Hình thức tính phí */
  @Column({ name: 'billing_type', type: 'varchar', length: 50, nullable: true })
  billingType?: string | null;

  /** Ngôn ngữ làm việc hỗ trợ (mặc định: VI · 中文 · EN) */
  @Column({ name: 'supported_languages', type: 'varchar', length: 100, default: 'VI · 中文 · EN', nullable: true })
  supportedLanguages?: string | null;

  /** Danh sách ngành trọng điểm liên quan (theo Catalogue: AI, Hạ tầng, BĐS, Khoáng sản, Nông nghiệp) */
  @Column({ name: 'key_industries', type: 'jsonb', nullable: true })
  keyIndustries?: string[] | null;

  @OneToMany(() => LegalServiceTranslation, (t) => t.service, { cascade: true })
  translations: LegalServiceTranslation[];
}
