import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength } from 'class-validator';

export class UpsertTranslationDto {
  @ApiProperty({ example: 'Tư Vấn Đầu Tư FDI' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @ApiPropertyOptional({ description: 'Bỏ trống để tự sinh từ title' })
  @IsString()
  @IsOptional()
  @MaxLength(220)
  slug?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  whenNeededCases?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  scopeItems?: Array<{ hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  processSteps?: Array<{ step?: number; timeline?: string; hanzi?: string; title: string; desc: string }>;

  @ApiPropertyOptional()
  @IsOptional()
  pricingPackages?: Array<{ name: string; hanzi?: string; isPopular?: boolean; features: string[] }>;

  @ApiPropertyOptional({ description: 'Ví dụ đối chiếu điều khoản song ngữ' })
  @IsOptional()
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

  @ApiPropertyOptional({ description: 'Danh sách câu hỏi thường gặp (FAQ)' })
  @IsOptional()
  faqItems?: Array<{ question: string; answer: string }> | null;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  contentHtml?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  metaTitle?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  metaDescription?: string;

  @ApiPropertyOptional({ default: false })
  @IsBoolean()
  @IsOptional()
  isComplete?: boolean;
}
