import { Injectable, Logger } from '@nestjs/common';
import { StorageService } from '../../../infrastructures/storage/storage.service';
import { SITE_SETTINGS_STORAGE_PREFIX } from '../constants/site-settings.constant';
import { BatchUpdateSiteSettingsDto } from '../dto/request/batch-update-site-settings.dto';
import { SiteSettingQueryDto } from '../dto/request/site-setting-query.dto';
import { UpdateSiteSettingDto } from '../dto/request/update-site-setting.dto';
import { SiteSettingAdminDto } from '../dto/response/site-setting-admin.dto';
import { SiteSetting } from '../entities/site-setting.entity';
import { SiteSettingGroup } from '../enums/site-setting-group.enum';
import { SiteSettingNotFoundException } from '../exceptions/site-setting.exception';
import { SiteSettingMapper } from '../mapper/site-setting.mapper';
import { SiteSettingRepository } from '../repositories/site-setting.repository';
import { collectCloudinaryKeysFromValue } from '../utils/cloudinary-keys.util';

@Injectable()
export class SiteSettingsService {
  private readonly logger = new Logger(SiteSettingsService.name);

  constructor(
    private readonly siteSettingRepo: SiteSettingRepository,
    private readonly mapper: SiteSettingMapper,
    private readonly storageService: StorageService,
  ) {}

  /** Public: Lấy cấu hình công khai (toàn bộ hoặc theo nhóm) */
  async findPublic(group?: string): Promise<Record<string, any>> {
    const items = group
      ? await this.siteSettingRepo.findByGroup(group)
      : await this.siteSettingRepo.findAll();
    return this.mapper.toFlatRecord(items);
  }

  /** Admin: Lấy tất cả cấu hình gom theo nhóm phục vụ giao diện quản trị */
  async findAllGroupedAdmin(
    query?: SiteSettingQueryDto,
  ): Promise<Record<string, Record<string, any>>> {
    const items = await this.siteSettingRepo.findAll(query);
    return this.mapper.toGroupedRecord(items);
  }

  /** Admin: Chi tiết một khối cấu hình theo key */
  async findByKeyAdmin(key: string): Promise<SiteSettingAdminDto> {
    const item = await this.siteSettingRepo.findByKey(key);
    if (!item) throw new SiteSettingNotFoundException(key);
    return this.mapper.toAdminResponse(item);
  }

  /** Admin: Cập nhật (hoặc tạo mới nếu chưa tồn tại) một khối cấu hình */
  async updateSetting(
    key: string,
    dto: UpdateSiteSettingDto,
  ): Promise<SiteSettingAdminDto> {
    let item = await this.siteSettingRepo.findByKey(key);
    const oldKeys = item
      ? collectCloudinaryKeysFromValue(item.value)
      : new Set<string>();

    if (!item) {
      item = this.siteSettingRepo.create({
        settingKey: key,
        settingGroup: this.resolveGroupFromKey(key),
        value: dto.value,
        description: dto.description ?? null,
      });
    } else {
      item.value = dto.value;
      if (dto.description !== undefined) {
        item.description = dto.description || null;
      }
    }

    const saved = await this.siteSettingRepo.save(item);

    const newKeys = collectCloudinaryKeysFromValue(dto.value);
    const removedCandidates = new Set<string>();
    for (const k of oldKeys) {
      if (!newKeys.has(k)) {
        removedCandidates.add(k);
      }
    }
    await this.cleanupUnusedCloudinaryKeys(removedCandidates);

    return this.mapper.toAdminResponse(saved);
  }

  /** Admin: Cập nhật hàng loạt nhiều khối cấu hình */
  async batchUpdate(dto: BatchUpdateSiteSettingsDto): Promise<void> {
    const existingRows = await this.siteSettingRepo.findAll();
    const rowMap = new Map<string, SiteSetting>(
      existingRows.map((row) => [row.settingKey, row]),
    );

    const oldKeys = new Set<string>();
    const toSave: SiteSetting[] = [];

    for (const [key, value] of Object.entries(dto.settings)) {
      const existing = rowMap.get(key);
      if (existing) {
        collectCloudinaryKeysFromValue(existing.value, oldKeys);
        existing.value = value;
        toSave.push(existing);
      } else {
        const created = this.siteSettingRepo.create({
          settingKey: key,
          settingGroup: this.resolveGroupFromKey(key),
          value,
        });
        rowMap.set(key, created);
        toSave.push(created);
      }
    }

    if (toSave.length > 0) {
      await this.siteSettingRepo.saveMany(toSave);
    }

    const updatedAllRows = Array.from(rowMap.values());
    await this.cleanupUnusedCloudinaryKeys(oldKeys, updatedAllRows);
  }

  /** Helper: Xác định settingGroup từ tiền tố của settingKey */
  private resolveGroupFromKey(key: string): SiteSettingGroup {
    if (key.startsWith('home_')) return SiteSettingGroup.HOME;
    if (key.startsWith('about_')) return SiteSettingGroup.ABOUT;
    if (key.startsWith('layout_')) return SiteSettingGroup.LAYOUT;
    return SiteSettingGroup.SITE;
  }

  /** Helper: Xóa các tệp ảnh Cloudinary cũ trong thư mục settings không còn được tham chiếu */
  private async cleanupUnusedCloudinaryKeys(
    candidateKeys: Set<string>,
    allRowsAfterSave?: SiteSetting[],
  ): Promise<void> {
    if (candidateKeys.size === 0) return;

    const allRows = allRowsAfterSave ?? (await this.siteSettingRepo.findAll());
    const activeKeys = new Set<string>();
    for (const row of allRows) {
      collectCloudinaryKeysFromValue(row.value, activeKeys);
    }

    for (const key of candidateKeys) {
      // Chỉ tự động xóa ảnh thuộc luatvanich/settings/ để bảo vệ ảnh gốc của module khác (như lawyers/)
      if (!key.startsWith(SITE_SETTINGS_STORAGE_PREFIX)) {
        continue;
      }
      if (!activeKeys.has(key)) {
        try {
          await this.storageService.deleteFile(key);
          this.logger.log(`Đã dọn dẹp ảnh Cloudinary cũ không còn sử dụng: ${key}`);
        } catch (err) {
          this.logger.warn(
            `Không thể xóa ảnh Cloudinary '${key}': ${(err as Error).message}`,
          );
        }
      }
    }
  }
}
