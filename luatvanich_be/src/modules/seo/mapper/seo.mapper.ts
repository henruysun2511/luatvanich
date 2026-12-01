import { Injectable } from '@nestjs/common';
import { SeoConfig } from '../entities/seo-config.entity';
import { SeoPageMeta } from '../entities/seo-page-meta.entity';
import { SeoConfigAdminDto } from '../dto/response/seo-config-admin.dto';
import { SeoPageMetaDto } from '../dto/response/seo-page-meta.dto';
import { SeoPublicDto } from '../dto/response/seo-public.dto';

@Injectable()
export class SeoMapper {
  /** Chuyển SeoConfig entity → response DTO chi tiết cho Admin */
  toConfigAdminResponse(entity: SeoConfig): SeoConfigAdminDto {
    return {
      id: entity.id,
      configKey: entity.configKey,
      value: entity.value,
      description: entity.description ?? undefined,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  /** Chuyển SeoPageMeta entity → response DTO */
  toPageMetaResponse(entity: SeoPageMeta): SeoPageMetaDto {
    return {
      id: entity.id,
      pageKey: entity.pageKey,
      titleVi: entity.titleVi ?? undefined,
      titleZh: entity.titleZh ?? undefined,
      descriptionVi: entity.descriptionVi ?? undefined,
      descriptionZh: entity.descriptionZh ?? undefined,
      keywordsVi: Array.isArray(entity.keywordsVi) ? entity.keywordsVi : [],
      keywordsZh: Array.isArray(entity.keywordsZh) ? entity.keywordsZh : [],
      ogImage: entity.ogImage ?? undefined,
      canonicalUrl: entity.canonicalUrl ?? undefined,
      noIndex: Boolean(entity.noIndex),
      noFollow: Boolean(entity.noFollow),
      updatedAt: entity.updatedAt,
    };
  }

  /** Tổng hợp cấu hình SEO cho Public & Admin */
  toPublicResponse(
    configs: SeoConfig[],
    pages: SeoPageMeta[],
  ): SeoPublicDto {
    const configMap: Record<string, Record<string, any>> = {};
    for (const cfg of configs) {
      configMap[cfg.configKey] = cfg.value;
    }

    const pageMap: Record<string, SeoPageMetaDto> = {};
    for (const page of pages) {
      pageMap[page.pageKey] = this.toPageMetaResponse(page);
    }

    return {
      configs: configMap,
      pages: pageMap,
    };
  }
}
