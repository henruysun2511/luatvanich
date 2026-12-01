import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeoConfig } from '../entities/seo-config.entity';

@Injectable()
export class SeoConfigRepository {
  constructor(
    @InjectRepository(SeoConfig)
    private readonly repo: Repository<SeoConfig>,
  ) {}

  create(data: Partial<SeoConfig>): SeoConfig {
    return this.repo.create(data);
  }

  async save(entity: SeoConfig): Promise<SeoConfig> {
    return this.repo.save(entity);
  }

  async saveMany(entities: SeoConfig[]): Promise<SeoConfig[]> {
    return this.repo.save(entities);
  }

  async findAll(): Promise<SeoConfig[]> {
    return this.repo.find({ order: { configKey: 'ASC' } });
  }

  async findByKey(configKey: string): Promise<SeoConfig | null> {
    return this.repo.findOne({ where: { configKey } });
  }
}
