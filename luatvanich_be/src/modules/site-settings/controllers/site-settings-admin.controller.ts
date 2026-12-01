import { Controller, Get, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SiteSettingsService } from '../services/site-settings.service';
import { BatchUpdateSiteSettingsDto } from '../dto/request/batch-update-site-settings.dto';
import { SiteSettingQueryDto } from '../dto/request/site-setting-query.dto';
import { UpdateSiteSettingDto } from '../dto/request/update-site-setting.dto';
import { SiteSettingAdminDto } from '../dto/response/site-setting-admin.dto';
import { RequirePermission } from '../../../common/decorators/require-permission.decorator';
import { PERMISSIONS } from '../../../common/constants/permission.constant';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { ApiResponse } from '../../../common/response/api-response';

@ApiTags('Site Settings (Admin)')
@Controller({ path: 'admin/site-settings', version: '1' })
export class SiteSettingsAdminController {
  constructor(private readonly siteSettingsService: SiteSettingsService) {}

  @Get()
  @RequirePermission(PERMISSIONS.SETTINGS_READ)
  @SwaggerDoc({
    summary: 'Admin: Lấy toàn bộ cấu hình gom theo nhóm phục vụ giao diện quản trị',
    bearerAuth: true,
  })
  async getAdminGrouped(@Query() query: SiteSettingQueryDto) {
    const data = await this.siteSettingsService.findAllGroupedAdmin(query);
    return ApiResponse.success(data, 'Lấy danh sách cấu hình thành công');
  }

  @Get(':key')
  @RequirePermission(PERMISSIONS.SETTINGS_READ)
  @SwaggerDoc({
    summary: 'Admin: Chi tiết một khối cấu hình theo key',
    responseType: SiteSettingAdminDto,
    bearerAuth: true,
  })
  async getAdminByKey(@Param('key') key: string) {
    const data = await this.siteSettingsService.findByKeyAdmin(key);
    return ApiResponse.success(data, 'Lấy chi tiết cấu hình thành công');
  }

  @Put('batch')
  @RequirePermission(PERMISSIONS.SETTINGS_WRITE)
  @SwaggerDoc({
    summary: 'Admin: Cập nhật hàng loạt nhiều khối cấu hình',
    bodyType: BatchUpdateSiteSettingsDto,
    bearerAuth: true,
  })
  async batchUpdate(@Body() dto: BatchUpdateSiteSettingsDto) {
    await this.siteSettingsService.batchUpdate(dto);
    return ApiResponse.success(null, 'Cập nhật cấu hình thành công');
  }

  @Put(':key')
  @RequirePermission(PERMISSIONS.SETTINGS_WRITE)
  @SwaggerDoc({
    summary: 'Admin: Cập nhật một khối cấu hình cụ thể',
    bodyType: UpdateSiteSettingDto,
    responseType: SiteSettingAdminDto,
    bearerAuth: true,
  })
  async update(
    @Param('key') key: string,
    @Body() dto: UpdateSiteSettingDto,
  ) {
    const data = await this.siteSettingsService.updateSetting(key, dto);
    return ApiResponse.success(data, 'Cập nhật cấu hình thành công');
  }
}
