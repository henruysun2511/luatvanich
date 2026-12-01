import { NotFoundException } from '@nestjs/common';

export class SiteSettingNotFoundException extends NotFoundException {
  constructor(key: string) {
    super(`Không tìm thấy cấu hình với mã "${key}"`);
  }
}
