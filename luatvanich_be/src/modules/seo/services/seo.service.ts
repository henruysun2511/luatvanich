import { Injectable, Logger } from '@nestjs/common';
import { StorageService } from '../../../infrastructures/storage/storage.service';
import {
  collectCloudinaryKeysFromValue,
  extractCloudinaryKeyFromUrl,
} from '../../site-settings/utils/cloudinary-keys.util';
import { SEO_STORAGE_PREFIX } from '../constants/seo.constant';
import { BatchUpdateSeoDto } from '../dto/request/batch-update-seo.dto';
import { UpsertSeoConfigDto } from '../dto/request/upsert-seo-config.dto';
import { UpsertSeoPageMetaDto } from '../dto/request/upsert-seo-page-meta.dto';
import { SeoConfigAdminDto } from '../dto/response/seo-config-admin.dto';
import { SeoPageMetaDto } from '../dto/response/seo-page-meta.dto';
import { SeoPublicDto } from '../dto/response/seo-public.dto';
import { SeoConfig } from '../entities/seo-config.entity';
import { SeoPageMeta } from '../entities/seo-page-meta.entity';
import { SeoConfigNotFoundException, SeoPageMetaNotFoundException } from '../exceptions/seo.exception';
import { SeoMapper } from '../mapper/seo.mapper';
import { SeoConfigRepository } from '../repositories/seo-config.repository';
import { SeoPageMetaRepository } from '../repositories/seo-page-meta.repository';

@Injectable()
export class SeoService {
  private readonly logger = new Logger(SeoService.name);

  constructor(
    private readonly configRepo: SeoConfigRepository,
    private readonly pageMetaRepo: SeoPageMetaRepository,
    private readonly mapper: SeoMapper,
    private readonly storageService: StorageService,
  ) {}

  /** Public: Lấy toàn bộ cấu hình SEO (global, schema, robots & page metas) */
  async findPublic(): Promise<SeoPublicDto> {
    const [configs, pages] = await Promise.all([
      this.configRepo.findAll(),
      this.pageMetaRepo.findAll(),
    ]);
    return this.mapper.toPublicResponse(configs, pages);
  }

  /** Admin: Lấy toàn bộ cấu hình SEO phục vụ giao diện quản trị */
  async findAllAdmin(): Promise<SeoPublicDto> {
    return this.findPublic();
  }

  /** Admin: Chi tiết 1 khối cấu hình SEO theo configKey */
  async findConfigByKeyAdmin(configKey: string): Promise<SeoConfigAdminDto> {
    const entity = await this.configRepo.findByKey(configKey);
    if (!entity) throw new SeoConfigNotFoundException(configKey);
    return this.mapper.toConfigAdminResponse(entity);
  }

  /** Admin: Chi tiết cấu hình SEO của 1 trang theo pageKey */
  async findPageMetaByKeyAdmin(pageKey: string): Promise<SeoPageMetaDto> {
    const entity = await this.pageMetaRepo.findByPageKey(pageKey);
    if (!entity) throw new SeoPageMetaNotFoundException(pageKey);
    return this.mapper.toPageMetaResponse(entity);
  }

  /** Admin: Tạo hoặc cập nhật 1 khối cấu hình SEO (global | schema | robots) */
  async upsertConfig(
    configKey: string,
    dto: UpsertSeoConfigDto,
  ): Promise<SeoConfigAdminDto> {
    let entity = await this.configRepo.findByKey(configKey);
    const oldKeys = entity
      ? collectCloudinaryKeysFromValue(entity.value)
      : new Set<string>();

    if (!entity) {
      entity = this.configRepo.create({
        configKey,
        value: dto.value,
        description: dto.description ?? null,
      });
    } else {
      entity.value = dto.value;
      if (dto.description !== undefined) {
        entity.description = dto.description || null;
      }
    }

    const saved = await this.configRepo.save(entity);
    await this.cleanupUnusedCloudinaryKeys(oldKeys);

    return this.mapper.toConfigAdminResponse(saved);
  }

  /** Admin: Tạo hoặc cập nhật SEO của 1 trang cố định */
  async upsertPageMeta(
    pageKey: string,
    dto: UpsertSeoPageMetaDto,
  ): Promise<SeoPageMetaDto> {
    let entity = await this.pageMetaRepo.findByPageKey(pageKey);
    const oldKeys = new Set<string>();
    if (entity?.ogImage) {
      const k = extractCloudinaryKeyFromUrl(entity.ogImage);
      if (k) oldKeys.add(k);
    }

    if (!entity) {
      entity = this.pageMetaRepo.create({
        pageKey,
        titleVi: dto.titleVi ?? null,
        titleZh: dto.titleZh ?? null,
        descriptionVi: dto.descriptionVi ?? null,
        descriptionZh: dto.descriptionZh ?? null,
        keywordsVi: dto.keywordsVi ?? [],
        keywordsZh: dto.keywordsZh ?? [],
        ogImage: dto.ogImage ?? null,
        canonicalUrl: dto.canonicalUrl ?? null,
        noIndex: dto.noIndex ?? false,
        noFollow: dto.noFollow ?? false,
      });
    } else {
      this.applyPageMetaDto(entity, dto);
    }

    const saved = await this.pageMetaRepo.save(entity);
    await this.cleanupUnusedCloudinaryKeys(oldKeys);

    return this.mapper.toPageMetaResponse(saved);
  }

  /** Admin: Cập nhật hàng loạt toàn bộ cấu hình SEO (configs + pages) */
  async batchUpdate(dto: BatchUpdateSeoDto): Promise<SeoPublicDto> {
    const candidateOldKeys = new Set<string>();

    if (dto.configs && Object.keys(dto.configs).length > 0) {
      const existingConfigs = await this.configRepo.findAll();
      const configMap = new Map<string, SeoConfig>(
        existingConfigs.map((c) => [c.configKey, c]),
      );
      const toSaveConfigs: SeoConfig[] = [];

      for (const [key, value] of Object.entries(dto.configs)) {
        const existing = configMap.get(key);
        if (existing) {
          collectCloudinaryKeysFromValue(existing.value, candidateOldKeys);
          existing.value = value;
          toSaveConfigs.push(existing);
        } else {
          toSaveConfigs.push(
            this.configRepo.create({
              configKey: key,
              value,
            }),
          );
        }
      }

      if (toSaveConfigs.length > 0) {
        await this.configRepo.saveMany(toSaveConfigs);
      }
    }

    if (dto.pages && dto.pages.length > 0) {
      const existingPages = await this.pageMetaRepo.findAll();
      const pageMap = new Map<string, SeoPageMeta>(
        existingPages.map((p) => [p.pageKey, p]),
      );
      const toSavePages: SeoPageMeta[] = [];

      for (const item of dto.pages) {
        const { pageKey, ...metaDto } = item;
        const existing = pageMap.get(pageKey);
        if (existing) {
          if (existing.ogImage) {
            const k = extractCloudinaryKeyFromUrl(existing.ogImage);
            if (k) candidateOldKeys.add(k);
          }
          this.applyPageMetaDto(existing, metaDto);
          toSavePages.push(existing);
        } else {
          toSavePages.push(
            this.pageMetaRepo.create({
              pageKey,
              titleVi: metaDto.titleVi ?? null,
              titleZh: metaDto.titleZh ?? null,
              descriptionVi: metaDto.descriptionVi ?? null,
              descriptionZh: metaDto.descriptionZh ?? null,
              keywordsVi: metaDto.keywordsVi ?? [],
              keywordsZh: metaDto.keywordsZh ?? [],
              ogImage: metaDto.ogImage ?? null,
              canonicalUrl: metaDto.canonicalUrl ?? null,
              noIndex: metaDto.noIndex ?? false,
              noFollow: metaDto.noFollow ?? false,
            }),
          );
        }
      }

      if (toSavePages.length > 0) {
        await this.pageMetaRepo.saveMany(toSavePages);
      }
    }

    await this.cleanupUnusedCloudinaryKeys(candidateOldKeys);
    return this.findPublic();
  }

  private applyPageMetaDto(
    entity: SeoPageMeta,
    dto: UpsertSeoPageMetaDto,
  ): void {
    if (dto.titleVi !== undefined) entity.titleVi = dto.titleVi || null;
    if (dto.titleZh !== undefined) entity.titleZh = dto.titleZh || null;
    if (dto.descriptionVi !== undefined)
      entity.descriptionVi = dto.descriptionVi || null;
    if (dto.descriptionZh !== undefined)
      entity.descriptionZh = dto.descriptionZh || null;
    if (dto.keywordsVi !== undefined) entity.keywordsVi = dto.keywordsVi;
    if (dto.keywordsZh !== undefined) entity.keywordsZh = dto.keywordsZh;
    if (dto.ogImage !== undefined) entity.ogImage = dto.ogImage || null;
    if (dto.canonicalUrl !== undefined)
      entity.canonicalUrl = dto.canonicalUrl || null;
    if (dto.noIndex !== undefined) entity.noIndex = dto.noIndex;
    if (dto.noFollow !== undefined) entity.noFollow = dto.noFollow;
  }

  /** Helper: Dọn dẹp các ảnh SEO trên Cloudinary không còn được tham chiếu */
  private async cleanupUnusedCloudinaryKeys(
    candidateKeys: Set<string>,
  ): Promise<void> {
    if (candidateKeys.size === 0) return;

    const [configs, pages] = await Promise.all([
      this.configRepo.findAll(),
      this.pageMetaRepo.findAll(),
    ]);

    const activeKeys = new Set<string>();
    for (const cfg of configs) {
      collectCloudinaryKeysFromValue(cfg.value, activeKeys);
    }
    for (const p of pages) {
      if (p.ogImage) {
        const k = extractCloudinaryKeyFromUrl(p.ogImage);
        if (k) activeKeys.add(k);
      }
    }

    for (const key of candidateKeys) {
      if (!key.startsWith(SEO_STORAGE_PREFIX)) continue;
      if (!activeKeys.has(key)) {
        try {
          await this.storageService.deleteFile(key);
          this.logger.log(`Đã dọn dẹp ảnh SEO Cloudinary không còn sử dụng: ${key}`);
        } catch (err) {
          this.logger.warn(
            `Không thể xóa ảnh SEO Cloudinary '${key}': ${(err as Error).message}`,
          );
        }
      }
    }
  }
}
