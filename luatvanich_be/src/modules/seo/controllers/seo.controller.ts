import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SeoService } from '../services/seo.service';
import { SeoPublicDto } from '../dto/response/seo-public.dto';
import { Public } from '../../../common/decorators/public.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { ApiResponse } from '../../../common/response/api-response';

@ApiTags('SEO (Public)')
@Controller({ path: 'seo', version: '1' })
@Public()
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get('public')
  @SwaggerDoc({
    summary: 'Lấy toàn bộ cấu hình SEO công khai (global, schema, robots & page metas)',
    responseType: SeoPublicDto,
  })
  async getPublicSeo() {
    const data = await this.seoService.findPublic();
    return ApiResponse.success(data, 'Lấy cấu hình SEO thành công');
  }
}
