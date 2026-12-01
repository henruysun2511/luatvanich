import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteSetting } from '../entities/site-setting.entity';
import { SiteSettingQueryDto } from '../dto/request/site-setting-query.dto';

@Injectable()
export class SiteSettingRepository {
  constructor(
    @InjectRepository(SiteSetting)
    private readonly repo: Repository<SiteSetting>,
  ) {}

  create(data: Partial<SiteSetting>): SiteSetting {
    return this.repo.create(data);
  }

  async save(entity: SiteSetting): Promise<SiteSetting> {
    return this.repo.save(entity);
  }

  async saveMany(entities: SiteSetting[]): Promise<SiteSetting[]> {
    return this.repo.save(entities);
  }

  async findAll(query?: SiteSettingQueryDto): Promise<SiteSetting[]> {
    const qb = this.repo.createQueryBuilder('s');

    if (query?.group) {
      qb.andWhere('s.settingGroup = :group', { group: query.group });
    }

    if (query?.q) {
      qb.andWhere(
        '(LOWER(s.settingKey) LIKE LOWER(:q) OR LOWER(s.description) LIKE LOWER(:q))',
        { q: `%${query.q.trim()}%` },
      );
    }

    qb.orderBy('s.settingGroup', 'ASC').addOrderBy('s.settingKey', 'ASC');
    return qb.getMany();
  }

  async findByGroup(settingGroup: string): Promise<SiteSetting[]> {
    return this.repo.find({
      where: { settingGroup },
      order: { settingKey: 'ASC' },
    });
  }

  async findByKey(settingKey: string): Promise<SiteSetting | null> {
    return this.repo.findOne({ where: { settingKey } });
  }
}
