import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { UpsertSeoPageMetaDto } from './upsert-seo-page-meta.dto';

export class BatchSeoPageItemDto extends UpsertSeoPageMetaDto {
  @ApiProperty({ example: 'home', description: 'Mã trang công khai' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  pageKey: string;
}

export class BatchUpdateSeoDto {
  @ApiPropertyOptional({
    description: 'Map configKey -> giá trị JSONB (global, schema, robots)',
  })
  @IsObject()
  @IsOptional()
  configs?: Record<string, Record<string, any>>;

  @ApiPropertyOptional({
    description: 'Danh sách cấu hình SEO theo từng trang',
    type: [BatchSeoPageItemDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BatchSeoPageItemDto)
  @IsOptional()
  pages?: BatchSeoPageItemDto[];
}
