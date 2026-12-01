import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SiteSettingsService } from '../services/site-settings.service';
import { Public } from '../../../common/decorators/public.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { ApiResponse } from '../../../common/response/api-response';

@ApiTags('Site Settings (Public)')
@Controller({ path: 'site-settings', version: '1' })
@Public()
export class SiteSettingsController {
  constructor(private readonly siteSettingsService: SiteSettingsService) {}

  @Get('public')
  @SwaggerDoc({
    summary: 'Lấy toàn bộ cấu hình công khai của website',
  })
  async getPublicSettings() {
    const data = await this.siteSettingsService.findPublic();
    return ApiResponse.success(data, 'Lấy cấu hình website thành công');
  }

  @Get('public/:group')
  @SwaggerDoc({
    summary: 'Lấy cấu hình công khai theo nhóm (site, layout, home, about)',
  })
  async getPublicByGroup(@Param('group') group: string) {
    const data = await this.siteSettingsService.findPublic(group);
    return ApiResponse.success(data, 'Lấy cấu hình theo nhóm thành công');
  }
}
