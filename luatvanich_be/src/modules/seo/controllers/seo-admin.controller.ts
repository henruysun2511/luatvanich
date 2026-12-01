import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SeoService } from '../services/seo.service';
import { BatchUpdateSeoDto } from '../dto/request/batch-update-seo.dto';
import { UpsertSeoConfigDto } from '../dto/request/upsert-seo-config.dto';
import { UpsertSeoPageMetaDto } from '../dto/request/upsert-seo-page-meta.dto';
import { SeoConfigAdminDto } from '../dto/response/seo-config-admin.dto';
import { SeoPageMetaDto } from '../dto/response/seo-page-meta.dto';
import { SeoPublicDto } from '../dto/response/seo-public.dto';
import { RequirePermission } from '../../../common/decorators/require-permission.decorator';
import { PERMISSIONS } from '../../../common/constants/permission.constant';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { ApiResponse } from '../../../common/response/api-response';

@ApiTags('SEO (Admin)')
@Controller({ path: 'admin/seo', version: '1' })
export class SeoAdminController {
  constructor(private readonly seoService: SeoService) {}

  @Get()
  @RequirePermission(PERMISSIONS.SETTINGS_READ)
  @SwaggerDoc({
    summary: 'Admin: Lấy toàn bộ cấu hình SEO (configs & page metas)',
    responseType: SeoPublicDto,
    bearerAuth: true,
  })
  async getAllAdmin() {
    const data = await this.seoService.findAllAdmin();
    return ApiResponse.success(data, 'Lấy cấu hình SEO thành công');
  }

  @Put('batch')
  @RequirePermission(PERMISSIONS.SETTINGS_WRITE)
  @SwaggerDoc({
    summary: 'Admin: Cập nhật hàng loạt cấu hình SEO (configs + pages)',
    bodyType: BatchUpdateSeoDto,
    responseType: SeoPublicDto,
    bearerAuth: true,
  })
  async batchUpdate(@Body() dto: BatchUpdateSeoDto) {
    const data = await this.seoService.batchUpdate(dto);
    return ApiResponse.success(data, 'Lưu cấu hình SEO thành công');
  }

  @Get('configs/:key')
  @RequirePermission(PERMISSIONS.SETTINGS_READ)
  @SwaggerDoc({
    summary: 'Admin: Chi tiết một khối cấu hình SEO theo key',
    responseType: SeoConfigAdminDto,
    bearerAuth: true,
  })
  async getConfigByKey(@Param('key') key: string) {
    const data = await this.seoService.findConfigByKeyAdmin(key);
    return ApiResponse.success(data, 'Lấy chi tiết cấu hình SEO thành công');
  }

  @Put('configs/:key')
  @RequirePermission(PERMISSIONS.SETTINGS_WRITE)
  @SwaggerDoc({
    summary: 'Admin: Cập nhật một khối cấu hình SEO (global, schema, robots)',
    bodyType: UpsertSeoConfigDto,
    responseType: SeoConfigAdminDto,
    bearerAuth: true,
  })
  async upsertConfig(
    @Param('key') key: string,
    @Body() dto: UpsertSeoConfigDto,
  ) {
    const data = await this.seoService.upsertConfig(key, dto);
    return ApiResponse.success(data, 'Cập nhật cấu hình SEO thành công');
  }

  @Get('pages/:pageKey')
  @RequirePermission(PERMISSIONS.SETTINGS_READ)
  @SwaggerDoc({
    summary: 'Admin: Chi tiết cấu hình SEO của một trang cố định',
    responseType: SeoPageMetaDto,
    bearerAuth: true,
  })
  async getPageMetaByKey(@Param('pageKey') pageKey: string) {
    const data = await this.seoService.findPageMetaByKeyAdmin(pageKey);
    return ApiResponse.success(data, 'Lấy cấu hình SEO trang thành công');
  }

  @Put('pages/:pageKey')
  @RequirePermission(PERMISSIONS.SETTINGS_WRITE)
  @SwaggerDoc({
    summary: 'Admin: Cập nhật cấu hình SEO của một trang cố định',
    bodyType: UpsertSeoPageMetaDto,
    responseType: SeoPageMetaDto,
    bearerAuth: true,
  })
  async upsertPageMeta(
    @Param('pageKey') pageKey: string,
    @Body() dto: UpsertSeoPageMetaDto,
  ) {
    const data = await this.seoService.upsertPageMeta(pageKey, dto);
    return ApiResponse.success(data, 'Cập nhật SEO trang thành công');
  }
}
