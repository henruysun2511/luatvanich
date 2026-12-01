import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDefined, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateSiteSettingDto {
  @ApiProperty({ description: 'Dữ liệu cấu hình JSON (Object hoặc Array)' })
  @IsDefined({ message: 'Giá trị cấu hình không được để trống' })
  value: Record<string, any>;

  @ApiPropertyOptional({ description: 'Mô tả ngắn gọn về khối cấu hình', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  description?: string;
}
