import { Injectable } from '@nestjs/common';
import { LegalServiceRepository } from '../repositories/legal-service.repository';
import { LegalServiceTranslationRepository } from '../repositories/legal-service-translation.repository';
import { LegalServiceMapper } from '../mapper/legal-service.mapper';
import { CreateLegalServiceDto } from '../dto/request/create-legal-service.dto';
import { UpdateLegalServiceDto } from '../dto/request/update-legal-service.dto';
import { LegalServiceQueryDto } from '../dto/request/legal-service-query.dto';
import { UpsertTranslationDto } from '../dto/request/upsert-translation.dto';
import { UpdateStatusDto } from '../dto/request/update-status.dto';
import { ReorderDto } from '../dto/request/reorder.dto';
import { LangCode, DEFAULT_LANG } from '../../../common/enums/lang.enum';
import { ContentStatus } from '../../../common/enums/content-status.enum';
import { BillingType } from '../enums/billing-type.enum';
import { generateViSlug, generateZhSlug, appendSlugSuffix } from '../../../common/utils/slug.util';
import { normalizePagination } from '../../../common/utils/pagination.util';
import { PaginatedResponse } from '../../../common/response/api-response';
import {
  LegalServiceNotFoundException,
  LegalServiceSlugConflictException,
} from '../exceptions/legal-service.exception';

@Injectable()
export class LegalServicesService {
  constructor(
    private readonly serviceRepo: LegalServiceRepository,
    private readonly translationRepo: LegalServiceTranslationRepository,
    private readonly mapper: LegalServiceMapper,
  ) {}

  // ── [PUBLIC] ─────────────────────────────────────────────────────────────

  async getPublicList(query: LegalServiceQueryDto) {
    const { page, limit } = normalizePagination(query);
    const [items, total] = await this.serviceRepo.findPublished(query);
    return PaginatedResponse.of(
      this.mapper.toPublicResponseList(items, query.lang || DEFAULT_LANG),
      total,
      page,
      limit,
    );
  }

  async getPublicBySlug(slug: string, lang: LangCode) {
    // BR1: Tìm dịch vụ theo slug, chỉ trả published
    const service = await this.serviceRepo.findBySlug(slug);
    if (!service) throw new LegalServiceNotFoundException(slug);
    return this.mapper.toPublicResponse(service, lang);
  }

  // ── [ADMIN] ──────────────────────────────────────────────────────────────

  async getAdminList(query: LegalServiceQueryDto) {
    const { page, limit } = normalizePagination(query);
    const [items, total] = await this.serviceRepo.findPaginatedAdmin(query);
    return PaginatedResponse.of(
      items.map((s) => this.mapper.toAdminResponse(s)),
      total,
      page,
      limit,
    );
  }

  async getAdminById(id: string) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);
    return this.mapper.toAdminResponse(service);
  }

  async create(dto: CreateLegalServiceDto) {
    // BR1: Sinh slug tiếng Việt
    const slugVi = await this.resolveSlug(dto.slugVi || dto.titleVi, LangCode.VI);

    const entity = this.serviceRepo.create({
      practiceAreaId: dto.practiceAreaId,
      isFeatured: dto.isFeatured ?? false,
      hanziBadge: dto.hanziBadge,
      coverImageUrl: dto.coverImageUrl,
      displayOrder: dto.displayOrder ?? 0,
      durationEstimate: dto.durationEstimate,
      billingType: dto.billingType as BillingType,
      supportedLanguages: dto.supportedLanguages,
      keyIndustries: dto.keyIndustries,
      status: ContentStatus.DRAFT,
    });
    const saved = await this.serviceRepo.save(entity, dto.practiceAreaId);

    // Tạo bản dịch tiếng Việt (bắt buộc)
    await this.translationRepo.upsert({
      serviceId: saved.id,
      languageCode: LangCode.VI,
      title: dto.titleVi,
      slug: slugVi,
      excerpt: dto.excerptVi,
      contentHtml: dto.contentHtmlVi,
      tags: dto.tagsVi,
      whenNeededCases: dto.whenNeededCasesVi,
      scopeItems: dto.scopeItemsVi,
      processSteps: dto.processStepsVi,
      pricingPackages: dto.pricingPackagesVi,
      comparisonExample: dto.comparisonExampleVi,
      faqItems: dto.faqItemsVi,
      isComplete: true,
    });

    // Tạo bản dịch tiếng Trung nếu có
    if (dto.titleZh) {
      const slugZh = await this.resolveSlug(dto.slugZh || dto.titleZh, LangCode.ZH_CN, saved.id);
      await this.translationRepo.upsert({
        serviceId: saved.id,
        languageCode: LangCode.ZH_CN,
        title: dto.titleZh,
        slug: slugZh,
        excerpt: dto.excerptZh,
        contentHtml: dto.contentHtmlZh,
        tags: dto.tagsZh,
        whenNeededCases: dto.whenNeededCasesZh,
        scopeItems: dto.scopeItemsZh,
        processSteps: dto.processStepsZh,
        pricingPackages: dto.pricingPackagesZh,
        comparisonExample: dto.comparisonExampleZh,
        faqItems: dto.faqItemsZh,
        isComplete: Boolean(dto.contentHtmlZh || dto.excerptZh),
      });
    }

    return this.getAdminById(saved.id);
  }

  async update(id: string, dto: UpdateLegalServiceDto) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);

    if (dto.practiceAreaId !== undefined) service.practiceAreaId = dto.practiceAreaId;
    if (dto.isFeatured !== undefined) service.isFeatured = dto.isFeatured;
    if (dto.hanziBadge !== undefined) service.hanziBadge = dto.hanziBadge;
    if (dto.coverImageUrl !== undefined) service.coverImageUrl = dto.coverImageUrl;
    if (dto.displayOrder !== undefined) service.displayOrder = dto.displayOrder;
    if (dto.durationEstimate !== undefined) service.durationEstimate = dto.durationEstimate;
    if (dto.billingType !== undefined) service.billingType = dto.billingType as BillingType;
    if (dto.supportedLanguages !== undefined) service.supportedLanguages = dto.supportedLanguages;
    if (dto.keyIndustries !== undefined) service.keyIndustries = dto.keyIndustries;
    await this.serviceRepo.save(service, dto.practiceAreaId);

    // Cập nhật bản dịch tiếng Việt nếu có
    if (dto.titleVi) {
      const slugVi = dto.slugVi
        ? await this.resolveSlug(dto.slugVi, LangCode.VI, id)
        : undefined;
      await this.translationRepo.upsert({
        serviceId: id,
        languageCode: LangCode.VI,
        title: dto.titleVi,
        ...(slugVi ? { slug: slugVi } : {}),
        ...(dto.excerptVi !== undefined ? { excerpt: dto.excerptVi } : {}),
        ...(dto.contentHtmlVi !== undefined ? { contentHtml: dto.contentHtmlVi } : {}),
        ...(dto.tagsVi !== undefined ? { tags: dto.tagsVi } : {}),
        ...(dto.whenNeededCasesVi !== undefined ? { whenNeededCases: dto.whenNeededCasesVi } : {}),
        ...(dto.scopeItemsVi !== undefined ? { scopeItems: dto.scopeItemsVi } : {}),
        ...(dto.processStepsVi !== undefined ? { processSteps: dto.processStepsVi } : {}),
        ...(dto.pricingPackagesVi !== undefined ? { pricingPackages: dto.pricingPackagesVi } : {}),
        ...(dto.comparisonExampleVi !== undefined ? { comparisonExample: dto.comparisonExampleVi } : {}),
        ...(dto.faqItemsVi !== undefined ? { faqItems: dto.faqItemsVi } : {}),
      });
    }

    // Cập nhật bản dịch tiếng Trung nếu có
    if (dto.titleZh) {
      const slugZh = dto.slugZh
        ? await this.resolveSlug(dto.slugZh, LangCode.ZH_CN, id)
        : await this.resolveSlug(dto.titleZh, LangCode.ZH_CN, id);
      await this.translationRepo.upsert({
        serviceId: id,
        languageCode: LangCode.ZH_CN,
        title: dto.titleZh,
        slug: slugZh,
        ...(dto.excerptZh !== undefined ? { excerpt: dto.excerptZh } : {}),
        ...(dto.contentHtmlZh !== undefined ? { contentHtml: dto.contentHtmlZh } : {}),
        ...(dto.tagsZh !== undefined ? { tags: dto.tagsZh } : {}),
        ...(dto.whenNeededCasesZh !== undefined ? { whenNeededCases: dto.whenNeededCasesZh } : {}),
        ...(dto.scopeItemsZh !== undefined ? { scopeItems: dto.scopeItemsZh } : {}),
        ...(dto.processStepsZh !== undefined ? { processSteps: dto.processStepsZh } : {}),
        ...(dto.pricingPackagesZh !== undefined ? { pricingPackages: dto.pricingPackagesZh } : {}),
        ...(dto.comparisonExampleZh !== undefined ? { comparisonExample: dto.comparisonExampleZh } : {}),
        ...(dto.faqItemsZh !== undefined ? { faqItems: dto.faqItemsZh } : {}),
        isComplete: Boolean(dto.contentHtmlZh || dto.excerptZh),
      });
    }

    return this.getAdminById(id);
  }

  async updateStatus(id: string, dto: UpdateStatusDto) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);
    service.status = dto.status;
    await this.serviceRepo.save(service);
    return this.getAdminById(id);
  }

  async upsertTranslation(id: string, lang: LangCode, dto: UpsertTranslationDto) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);

    // BR2: Kiểm tra slug không trùng
    const slug = await this.resolveSlug(dto.slug || dto.title, lang, id);

    await this.translationRepo.upsert({
      serviceId: id,
      languageCode: lang,
      title: dto.title,
      slug,
      excerpt: dto.excerpt,
      contentHtml: dto.contentHtml,
      tags: dto.tags,
      whenNeededCases: dto.whenNeededCases,
      scopeItems: dto.scopeItems,
      processSteps: dto.processSteps,
      pricingPackages: dto.pricingPackages,
      comparisonExample: dto.comparisonExample,
      faqItems: dto.faqItems,
      metaTitle: dto.metaTitle,
      metaDescription: dto.metaDescription,
      isComplete: dto.isComplete ?? false,
    });

    return this.getAdminById(id);
  }

  async getTranslations(id: string) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);
    return this.translationRepo.findAllByService(id);
  }

  async reorder(dto: ReorderDto) {
    await this.serviceRepo.reorder(dto.ids);
  }

  async remove(id: string) {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new LegalServiceNotFoundException(id);

    await this.serviceRepo.softDelete(id);
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  /**
   * Sinh slug duy nhất: kiểm tra trùng và thêm suffix nếu cần.
   */
  private async resolveSlug(raw: string, lang: LangCode, excludeServiceId?: string): Promise<string> {
    const baseSlug = lang === LangCode.ZH_CN ? generateZhSlug(raw) : generateViSlug(raw);
    let slug = baseSlug;
    let count = 1;

    while (await this.translationRepo.isSlugTaken(slug, excludeServiceId)) {
      slug = appendSlugSuffix(baseSlug, ++count);
    }

    return slug;
  }
}
