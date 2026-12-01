import { NotFoundException } from '@nestjs/common';

export class SeoConfigNotFoundException extends NotFoundException {
  constructor(configKey: string) {
    super(`Không tìm thấy cấu hình SEO với mã "${configKey}"`);
  }
}

export class SeoPageMetaNotFoundException extends NotFoundException {
  constructor(pageKey: string) {
    super(`Không tìm thấy cấu hình SEO cho trang "${pageKey}"`);
  }
}
