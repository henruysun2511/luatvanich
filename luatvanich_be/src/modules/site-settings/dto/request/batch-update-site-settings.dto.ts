import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject } from 'class-validator';

export class BatchUpdateSiteSettingsDto {
  @ApiProperty({
    description: 'Map các key cấu hình và giá trị JSON tương ứng',
    example: { home_hero: { title: { vi: 'Luật Vạn Ích', zh: '万益' } } },
  })
  @IsObject({ message: 'Danh sách cấu hình phải là một đối tượng hợp lệ' })
  @IsNotEmpty({ message: 'Danh sách cấu hình không được để trống' })
  settings: Record<string, any>;
}
