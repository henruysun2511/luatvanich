import { apiClient } from "@/lib/axios";
import type {
  PaginatedLegalServicesResponse,
  LegalServiceItem,
  LegalServiceQueryParams,
  CreateLegalServiceInput,
  UpdateLegalServiceInput,
  ServicePublishStatus,
  LegalServicePublicItem,
} from "../types/service.types";

const LEGAL_SERVICES_ADMIN_URL = "/admin/legal-services";
const LEGAL_SERVICES_PUBLIC_URL = "/legal-services";

export const legalServicesService = {
  /** Admin: Lấy danh sách dịch vụ pháp lý phân trang */
  getAdminServices: async (
    params?: LegalServiceQueryParams,
  ): Promise<PaginatedLegalServicesResponse> => {
    const res = await apiClient.get<{ data: PaginatedLegalServicesResponse }>(
      LEGAL_SERVICES_ADMIN_URL,
      { params },
    );
    return res.data.data;
  },

  /** Admin: Chi tiết một dịch vụ */
  getAdminServiceDetail: async (id: string): Promise<LegalServiceItem> => {
    const res = await apiClient.get<{ data: LegalServiceItem }>(
      `${LEGAL_SERVICES_ADMIN_URL}/${id}`,
    );
    return res.data.data;
  },

  /** Admin: Tạo mới dịch vụ */
  createService: async (
    payload: CreateLegalServiceInput,
  ): Promise<LegalServiceItem> => {
    const res = await apiClient.post<{ data: LegalServiceItem }>(
      LEGAL_SERVICES_ADMIN_URL,
      payload,
    );
    return res.data.data;
  },

  /** Admin: Cập nhật dịch vụ */
  updateService: async (
    id: string,
    payload: UpdateLegalServiceInput,
  ): Promise<LegalServiceItem> => {
    const res = await apiClient.patch<{ data: LegalServiceItem }>(
      `${LEGAL_SERVICES_ADMIN_URL}/${id}`,
      payload,
    );
    return res.data.data;
  },

  /** Admin: Cập nhật nhanh trạng thái */
  updateStatus: async (
    id: string,
    status: ServicePublishStatus,
  ): Promise<LegalServiceItem> => {
    const res = await apiClient.patch<{ data: LegalServiceItem }>(
      `${LEGAL_SERVICES_ADMIN_URL}/${id}/status`,
      { status },
    );
    return res.data.data;
  },

  /** Admin: Đổi thứ tự hiển thị */
  reorderServices: async (ids: string[]): Promise<void> => {
    await apiClient.patch(`${LEGAL_SERVICES_ADMIN_URL}/reorder`, { ids });
  },

  /** Admin: Xóa mềm dịch vụ */
  deleteService: async (id: string): Promise<void> => {
    await apiClient.delete(`${LEGAL_SERVICES_ADMIN_URL}/${id}`);
  },

  /** Public: Lấy danh sách dịch vụ công khai */
  getPublicServices: async (
    lang = "vi",
    practiceAreaId?: string,
  ): Promise<LegalServicePublicItem[]> => {
    const res = await apiClient.get<{
      data: LegalServicePublicItem[] | { items: LegalServicePublicItem[] };
    }>(LEGAL_SERVICES_PUBLIC_URL, {
      params: { lang, practiceAreaId },
    });
    const payload = res.data.data;
    if (Array.isArray(payload)) return payload;
    if (payload && "items" in payload && Array.isArray(payload.items))
      return payload.items;
    return [];
  },

  /** Public: Lấy chi tiết dịch vụ theo slug */
  getPublicServiceBySlug: async (
    slug: string,
    lang = "vi",
  ): Promise<LegalServicePublicItem> => {
    const res = await apiClient.get<{ data: LegalServicePublicItem }>(
      `${LEGAL_SERVICES_PUBLIC_URL}/${slug}`,
      { params: { lang } },
    );
    return res.data.data;
  },
};
