import { Injectable } from '@nestjs/common';
import { SiteSetting } from '../entities/site-setting.entity';
import { SiteSettingAdminDto } from '../dto/response/site-setting-admin.dto';

@Injectable()
export class SiteSettingMapper {
  /** Chuyển entity → response DTO chi tiết cho Admin */
  toAdminResponse(entity: SiteSetting): SiteSettingAdminDto {
    return {
      id: entity.id,
      settingKey: entity.settingKey,
      settingGroup: entity.settingGroup,
      value: entity.value,
      description: entity.description ?? undefined,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  /** Gom danh sách settings thành map phẳng { [settingKey]: value } */
  toFlatRecord(entities: SiteSetting[]): Record<string, any> {
    const result: Record<string, any> = {};
    for (const item of entities) {
      result[item.settingKey] = item.value;
    }
    return result;
  }

  /** Gom danh sách settings theo nhóm { [settingGroup]: { [settingKey]: value } } */
  toGroupedRecord(
    entities: SiteSetting[],
  ): Record<string, Record<string, any>> {
    const grouped: Record<string, Record<string, any>> = {};
    for (const item of entities) {
      if (!grouped[item.settingGroup]) {
        grouped[item.settingGroup] = {};
      }
      grouped[item.settingGroup][item.settingKey] = item.value;
    }
    return grouped;
  }
}
