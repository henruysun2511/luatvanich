import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SeoPageMetaDto {
  @ApiProperty() id: string;
  @ApiProperty({ example: 'home' }) pageKey: string;
  @ApiPropertyOptional() titleVi?: string;
  @ApiPropertyOptional() titleZh?: string;
  @ApiPropertyOptional() descriptionVi?: string;
  @ApiPropertyOptional() descriptionZh?: string;
  @ApiProperty({ type: [String] }) keywordsVi: string[];
  @ApiProperty({ type: [String] }) keywordsZh: string[];
  @ApiPropertyOptional() ogImage?: string;
  @ApiPropertyOptional() canonicalUrl?: string;
  @ApiProperty() noIndex: boolean;
  @ApiProperty() noFollow: boolean;
  @ApiProperty() updatedAt: Date;
}
