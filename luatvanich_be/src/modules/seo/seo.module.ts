import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeoConfig } from './entities/seo-config.entity';
import { SeoPageMeta } from './entities/seo-page-meta.entity';
import { SeoConfigRepository } from './repositories/seo-config.repository';
import { SeoPageMetaRepository } from './repositories/seo-page-meta.repository';
import { SeoMapper } from './mapper/seo.mapper';
import { SeoService } from './services/seo.service';
import { SeoController } from './controllers/seo.controller';
import { SeoAdminController } from './controllers/seo-admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SeoConfig, SeoPageMeta])],
  controllers: [SeoAdminController, SeoController],
  providers: [
    SeoService,
    SeoConfigRepository,
    SeoPageMetaRepository,
    SeoMapper,
  ],
  exports: [
    SeoService,
    SeoConfigRepository,
    SeoPageMetaRepository,
    SeoMapper,
    TypeOrmModule,
  ],
})
export class SeoModule {}
