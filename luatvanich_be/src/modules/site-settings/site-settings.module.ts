import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SiteSetting } from './entities/site-setting.entity';
import { SiteSettingsService } from './services/site-settings.service';
import { SiteSettingRepository } from './repositories/site-setting.repository';
import { SiteSettingMapper } from './mapper/site-setting.mapper';
import { SiteSettingsController } from './controllers/site-settings.controller';
import { SiteSettingsAdminController } from './controllers/site-settings-admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SiteSetting])],
  controllers: [SiteSettingsAdminController, SiteSettingsController],
  providers: [SiteSettingsService, SiteSettingRepository, SiteSettingMapper],
  exports: [
    SiteSettingsService,
    SiteSettingRepository,
    SiteSettingMapper,
    TypeOrmModule,
  ],
})
export class SiteSettingsModule {}
