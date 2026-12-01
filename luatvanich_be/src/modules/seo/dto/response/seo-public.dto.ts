import { ApiProperty } from '@nestjs/swagger';
import { SeoPageMetaDto } from './seo-page-meta.dto';

export class SeoPublicDto {
  @ApiProperty({ description: 'Map các khối cấu hình SEO: global, schema, robots' })
  configs: Record<string, Record<string, any>>;

  @ApiProperty({ description: 'Map cấu hình SEO theo từng pageKey' })
  pages: Record<string, SeoPageMetaDto>;
}
