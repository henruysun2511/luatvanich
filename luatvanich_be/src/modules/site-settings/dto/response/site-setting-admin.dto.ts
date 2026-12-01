import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SiteSettingAdminDto {
  @ApiProperty() id: string;
  @ApiProperty({ example: 'site_info' }) settingKey: string;
  @ApiProperty({ example: 'site' }) settingGroup: string;
  @ApiProperty({ description: 'Dữ liệu JSONB của khối cấu hình' }) value: Record<string, any>;
  @ApiPropertyOptional() description?: string;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}
