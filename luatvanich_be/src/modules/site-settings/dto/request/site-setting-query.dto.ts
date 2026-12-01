import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { SiteSettingGroup } from '../../enums/site-setting-group.enum';

export class SiteSettingQueryDto {
  @ApiPropertyOptional({ enum: SiteSettingGroup, description: 'Lọc theo nhóm cấu hình' })
  @IsEnum(SiteSettingGroup)
  @IsOptional()
  group?: SiteSettingGroup;

  @ApiPropertyOptional({ description: 'Tìm theo settingKey hoặc mô tả' })
  @IsString()
  @IsOptional()
  q?: string;
}
