import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeoPageMeta } from '../entities/seo-page-meta.entity';

@Injectable()
export class SeoPageMetaRepository {
  constructor(
    @InjectRepository(SeoPageMeta)
    private readonly repo: Repository<SeoPageMeta>,
  ) {}

  create(data: Partial<SeoPageMeta>): SeoPageMeta {
    return this.repo.create(data);
  }

  async save(entity: SeoPageMeta): Promise<SeoPageMeta> {
    return this.repo.save(entity);
  }

  async saveMany(entities: SeoPageMeta[]): Promise<SeoPageMeta[]> {
    return this.repo.save(entities);
  }

  async findAll(): Promise<SeoPageMeta[]> {
    return this.repo.find({ order: { pageKey: 'ASC' } });
  }

  async findByPageKey(pageKey: string): Promise<SeoPageMeta | null> {
    return this.repo.findOne({ where: { pageKey } });
  }
}
