import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SeoConfigAdminDto {
  @ApiProperty() id: string;
  @ApiProperty({ example: 'global' }) configKey: string;
  @ApiProperty() value: Record<string, any>;
  @ApiPropertyOptional() description?: string;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}
