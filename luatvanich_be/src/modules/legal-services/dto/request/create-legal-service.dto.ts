import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsUUID, MaxLength, IsArray } from 'class-validator';
import { LangCode } from '../../../../common/enums/lang.enum';

export class CreateLegalServiceDto {
  @ApiPropertyOptional({ description: 'UUID lĩnh vực pháp lý cha' })
  @IsUUID()
  @IsOptional()
  practiceAreaId?: string;

  @ApiPropertyOptional({ description: 'URL ảnh đại diện / ảnh bìa dịch vụ' })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  coverImageUrl?: string;

  @ApiPropertyOptional({ default: 0, description: 'Thứ tự sắp xếp hiển thị' })
  @IsOptional()
  displayOrder?: number;

  @ApiPropertyOptional({ default: false })
  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @ApiPropertyOptional({ example: '投', description: 'Chữ Hán đại diện đơn lẻ hiển thị trên card' })
  @IsString()
  @IsOptional()
  @MaxLength(10)
  hanziBadge?: string;

  @ApiPropertyOptional({ example: '3 – 7 ngày' })
  @IsString()
  @IsOptional()
  @MaxLength(80)
  durationEstimate?: string;

  @ApiPropertyOptional({ example: 'by_contract' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  billingType?: string;

  @ApiPropertyOptional({ example: 'VI · 中文 · EN' })
  @IsString()
  @IsOptional()
  @MaxLength(120)
  supportedLanguages?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsOptional()
  keyIndustries?: string[];

  // ── Nội dung tiếng Việt (bắt buộc) ─────────────────────────────────
  @ApiProperty({ example: 'Tư Vấn Đầu Tư FDI' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titleVi: string;

  @ApiPropertyOptional({ example: 'tu-van-dau-tu-fdi', description: 'Bỏ trống để tự sinh từ titleVi' })
  @IsString()
  @IsOptional()
  @MaxLength(220)
  slugVi?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  excerptVi?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  contentHtmlVi?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  tagsVi?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  whenNeededCasesVi?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  scopeItemsVi?: Array<{ hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  processStepsVi?: Array<{ step?: number; timeline?: string; hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  pricingPackagesVi?: Array<{ name: string; hanzi?: string; isPopular?: boolean; features: string[]; price?: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  comparisonExampleVi?: {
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

  @ApiPropertyOptional()
  @IsOptional()
  faqItemsVi?: Array<{ question: string; answer: string }>;

  // ── Nội dung tiếng Trung (tùy chọn) ────────────────────────────────
  @ApiPropertyOptional({ example: '外商直接投资咨询' })
  @IsString()
  @IsOptional()
  @MaxLength(200)
  titleZh?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  slugZh?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  excerptZh?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  contentHtmlZh?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  tagsZh?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  whenNeededCasesZh?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  scopeItemsZh?: Array<{ hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  processStepsZh?: Array<{ step?: number; timeline?: string; hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  pricingPackagesZh?: Array<{ name: string; hanzi?: string; isPopular?: boolean; features: string[]; price?: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  comparisonExampleZh?: {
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

  @ApiPropertyOptional()
  @IsOptional()
  faqItemsZh?: Array<{ question: string; answer: string }>;
}
