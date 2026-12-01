import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContentStatus } from '../../../../common/enums/content-status.enum';

export class TranslationSummaryDto {
  @ApiProperty() languageCode: string;
  @ApiProperty() title: string;
  @ApiProperty() slug: string;
  @ApiProperty() isComplete: boolean;
  @ApiPropertyOptional() excerpt?: string;
  @ApiPropertyOptional() contentHtml?: string;
  @ApiPropertyOptional({ type: [String] }) tags?: string[];
  @ApiPropertyOptional({ type: [String] }) whenNeededCases?: string[];
  @ApiPropertyOptional() scopeItems?: any[];
  @ApiPropertyOptional() processSteps?: any[];
  @ApiPropertyOptional() pricingPackages?: any[];
  @ApiPropertyOptional() comparisonExample?: any;
  @ApiPropertyOptional() faqItems?: Array<{ question: string; answer: string }>;
  @ApiPropertyOptional() metaTitle?: string;
  @ApiPropertyOptional() metaDescription?: string;
}

export class LegalServiceAdminDto {
  @ApiProperty() id: string;
  @ApiPropertyOptional() practiceAreaId?: string;
  @ApiPropertyOptional() practiceArea?: { id: string; name: string } | null;
  @ApiProperty({ enum: ContentStatus }) status: ContentStatus;
  @ApiProperty() displayOrder: number;
  @ApiProperty() isFeatured: boolean;
  @ApiPropertyOptional() hanziBadge?: string;
  @ApiPropertyOptional() durationEstimate?: string;
  @ApiPropertyOptional() billingType?: string;
  @ApiPropertyOptional() supportedLanguages?: string;
  @ApiPropertyOptional({ type: [String] }) keyIndustries?: string[];
  @ApiPropertyOptional() coverImageUrl?: string;
  @ApiProperty({ type: [TranslationSummaryDto] }) translations: TranslationSummaryDto[];
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}
