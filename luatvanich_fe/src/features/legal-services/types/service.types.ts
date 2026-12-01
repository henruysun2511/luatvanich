export type ServicePublishStatus = "published" | "draft";
export type BillingType = "fixed" | "hourly" | "contingency" | "by_contract";

/** Một mục phạm vi dịch vụ */
export interface ScopeItem {
  hanzi?: string;
  title: string;
  desc: string;
}

/** Một bước trong quy trình */
export interface ProcessStep {
  step?: number;
  timeline?: string;
  hanzi?: string;
  title: string;
  desc: string;
}

/** Một gói dịch vụ / pricing */
export interface PricingPackage {
  name: string;
  hanzi?: string;
  isPopular?: boolean;
  features: string[];
  price?: string;
}

/** Ví dụ đối chiếu điều khoản song ngữ & cảnh báo lệch */
export interface ComparisonExample {
  title?: string;
  desc?: string;
  viTerm: string;
  viClause: string;
  viContent: string;
  zhTerm: string;
  zhClause: string;
  zhContent: string;
  flagLabel?: string;
  flagContent: string;
  note?: string;
}

/** Một câu hỏi thường gặp (FAQ) */
export interface ServiceFaqItem {
  question: string;
  answer: string;
}

/** Public DTO cho chi tiết dịch vụ */
export interface LegalServicePublicItem {
  id: string;
  practiceAreaId?: string | null;
  practiceArea?: { id: string; name: string } | null;
  hanziBadge?: string | null;
  coverImageUrl?: string | null;
  displayOrder: number;
  isFeatured: boolean;
  durationEstimate?: string | null;
  billingType?: BillingType | string | null;
  supportedLanguages?: string | null;
  keyIndustries?: string[] | null;
  slug: string;
  title: string;
  excerpt?: string | null;
  contentHtml?: string | null;
  tags?: string[] | null;
  whenNeededCases?: string[] | null;
  scopeItems?: ScopeItem[] | null;
  processSteps?: ProcessStep[] | null;
  pricingPackages?: PricingPackage[] | null;
  comparisonExample?: ComparisonExample | null;
  faqItems?: ServiceFaqItem[] | null;
}

export interface ServiceTranslationSummaryItem {
  languageCode: "vi" | "zh-CN";
  title: string;
  slug: string;
  isComplete: boolean;
  excerpt?: string;
  contentHtml?: string;
  tags?: string[];
  whenNeededCases?: string[];
  scopeItems?: ScopeItem[];
  processSteps?: ProcessStep[];
  pricingPackages?: PricingPackage[];
  comparisonExample?: ComparisonExample | null;
  faqItems?: ServiceFaqItem[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface LegalServiceItem {
  id: string;
  practiceAreaId?: string | null;
  practiceArea?: {
    id: string;
    name: string;
  } | null;
  status: ServicePublishStatus;
  displayOrder: number;
  isFeatured: boolean;
  hanziBadge?: string | null;
  durationEstimate?: string | null;
  billingType?: string | null;
  supportedLanguages?: string | null;
  keyIndustries?: string[] | null;
  coverImageUrl?: string | null;
  translations: ServiceTranslationSummaryItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedLegalServicesResponse {
  items: LegalServiceItem[];
  total: number;
  page: number;
  limit: number;
}

export interface LegalServiceQueryParams {
  page?: number;
  limit?: number;
  q?: string;
  status?: ServicePublishStatus;
  practiceAreaId?: string;
  isFeatured?: boolean;
}

export interface CreateLegalServiceInput {
  practiceAreaId?: string | null;
  coverImageUrl?: string | null;
  displayOrder?: number;
  isFeatured?: boolean;
  hanziBadge?: string | null;
  durationEstimate?: string | null;
  billingType?: string | null;
  supportedLanguages?: string | null;
  keyIndustries?: string[] | null;
  titleVi: string;
  slugVi?: string;
  excerptVi?: string | null;
  contentHtmlVi?: string | null;
  tagsVi?: string[] | null;
  whenNeededCasesVi?: string[] | null;
  scopeItemsVi?: ScopeItem[] | null;
  processStepsVi?: ProcessStep[] | null;
  pricingPackagesVi?: PricingPackage[] | null;
  comparisonExampleVi?: ComparisonExample | null;
  faqItemsVi?: ServiceFaqItem[] | null;
  titleZh?: string | null;
  slugZh?: string | null;
  excerptZh?: string | null;
  contentHtmlZh?: string | null;
  tagsZh?: string[] | null;
  whenNeededCasesZh?: string[] | null;
  scopeItemsZh?: ScopeItem[] | null;
  processStepsZh?: ProcessStep[] | null;
  pricingPackagesZh?: PricingPackage[] | null;
  comparisonExampleZh?: ComparisonExample | null;
  faqItemsZh?: ServiceFaqItem[] | null;
}

export type UpdateLegalServiceInput = Partial<CreateLegalServiceInput>;
