export type OfficeStatus = 'draft' | 'published';

export interface OfficeTranslationItem {
  languageCode: 'vi' | 'zh-CN';
  name: string;
  address: string;
  workingHours?: string;
  description?: string;
  isComplete: boolean;
  updatedAt?: string;
}

export interface OfficeItem {
  id: string;
  code: string;
  phone?: string;
  fax?: string;
  email?: string;
  wechatId?: string;
  wechatQrUrl?: string;
  imageUrl?: string;
  latitude?: number;
  longitude?: number;
  mapEmbedUrl?: string;
  isHeadquarters: boolean;
  displayOrder: number;
  status: OfficeStatus;
  translations: OfficeTranslationItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicOfficeItem {
  id: string;
  code: string;
  name: string;
  address: string;
  workingHours?: string;
  description?: string;
  phone?: string;
  fax?: string;
  email?: string;
  wechatId?: string;
  wechatQrUrl?: string;
  imageUrl?: string;
  latitude?: number;
  longitude?: number;
  mapEmbedUrl?: string;
  isHeadquarters: boolean;
  displayOrder: number;
  fallback?: boolean;
}

export interface PaginatedOfficesResponse {
  items: OfficeItem[];
  total: number;
  page: number;
  limit: number;
}

export interface OfficeQueryParams {
  q?: string;
  status?: OfficeStatus;
  isHeadquarters?: boolean;
  page?: number;
  limit?: number;
}

export interface UpsertOfficeTranslationInput {
  languageCode: 'vi' | 'zh-CN';
  name: string;
  address: string;
  workingHours?: string | null;
  description?: string | null;
  isComplete?: boolean;
}

export interface CreateOfficeInput {
  code: string;
  phone?: string | null;
  fax?: string | null;
  email?: string | null;
  wechatId?: string | null;
  wechatQrUrl?: string | null;
  imageUrl?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  mapEmbedUrl?: string | null;
  isHeadquarters?: boolean;
  displayOrder?: number;
  status?: OfficeStatus;
  translations: UpsertOfficeTranslationInput[];
}

export type UpdateOfficeInput = Partial<CreateOfficeInput>;
