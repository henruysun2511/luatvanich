import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LegalServicePublicDto {
  @ApiProperty() id: string;
  @ApiProperty() title: string;
  @ApiProperty() slug: string;
  @ApiPropertyOptional() excerpt?: string;
  @ApiPropertyOptional() contentHtml?: string;
  @ApiPropertyOptional() metaTitle?: string;
  @ApiPropertyOptional() metaDescription?: string;
  @ApiPropertyOptional() coverImageUrl?: string;
  @ApiProperty() isFeatured: boolean;
  @ApiProperty() displayOrder: number;
  @ApiPropertyOptional({ example: '投', description: 'Chữ Hán đại diện đơn lẻ' })
  hanziBadge?: string;
  @ApiPropertyOptional({ example: '3 – 7 ngày' })
  durationEstimate?: string;
  @ApiPropertyOptional({ example: 'by_contract' })
  billingType?: string;
  @ApiPropertyOptional({ example: 'VI · 中文 · EN' })
  supportedLanguages?: string;
  @ApiPropertyOptional({ type: [String] })
  keyIndustries?: string[];
  @ApiPropertyOptional()
  practiceAreaId?: string;
  @ApiPropertyOptional({ type: [String] })
  tags?: string[];
  @ApiPropertyOptional({ type: [String] })
  whenNeededCases?: string[];
  @ApiPropertyOptional()
  scopeItems?: any[];
  @ApiPropertyOptional()
  processSteps?: any[];
  @ApiPropertyOptional()
  pricingPackages?: any[];
  @ApiPropertyOptional({ description: 'Ví dụ đối chiếu song ngữ' })
  comparisonExample?: any;
  @ApiPropertyOptional({ description: 'Hỏi đáp thường gặp' })
  faqItems?: Array<{ question: string; answer: string }>;
  /** true nếu thiếu bản dịch yêu cầu, trả về fallback tiếng Việt */
  @ApiPropertyOptional() fallback?: boolean;
}
