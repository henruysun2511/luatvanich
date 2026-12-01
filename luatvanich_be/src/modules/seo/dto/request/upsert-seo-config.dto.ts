import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDefined, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpsertSeoConfigDto {
  @ApiProperty({ description: 'Dữ liệu cấu hình SEO JSONB' })
  @IsDefined({ message: 'Giá trị cấu hình SEO không được để trống' })
  @IsObject({ message: 'Giá trị cấu hình SEO phải là một đối tượng hợp lệ' })
  value: Record<string, any>;

  @ApiPropertyOptional({ description: 'Mô tả ngắn gọn', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  description?: string;
}
