import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpsertSeoPageMetaDto {
  @ApiPropertyOptional({ description: 'Tiêu đề SEO tiếng Việt', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  titleVi?: string;

  @ApiPropertyOptional({ description: 'Tiêu đề SEO tiếng Trung', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  titleZh?: string;

  @ApiPropertyOptional({ description: 'Mô tả SEO tiếng Việt' })
  @IsString()
  @IsOptional()
  descriptionVi?: string;

  @ApiPropertyOptional({ description: 'Mô tả SEO tiếng Trung' })
  @IsString()
  @IsOptional()
  descriptionZh?: string;

  @ApiPropertyOptional({ description: 'Từ khóa SEO tiếng Việt', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  keywordsVi?: string[];

  @ApiPropertyOptional({ description: 'Từ khóa SEO tiếng Trung', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  keywordsZh?: string[];

  @ApiPropertyOptional({ description: 'URL ảnh Open Graph riêng của trang', maxLength: 500 })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  ogImage?: string;

  @ApiPropertyOptional({ description: 'Canonical URL tùy chỉnh', maxLength: 500 })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  canonicalUrl?: string;

  @ApiPropertyOptional({ description: 'Chặn công cụ tìm kiếm lập chỉ mục (noindex)', default: false })
  @IsBoolean()
  @IsOptional()
  noIndex?: boolean;

  @ApiPropertyOptional({ description: 'Chặn công cụ tìm kiếm theo dõi liên kết (nofollow)', default: false })
  @IsBoolean()
  @IsOptional()
  noFollow?: boolean;
}
