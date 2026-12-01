import { apiClient } from "@/lib/axios";
import type {
  PaginatedLawyersResponse,
  PaginatedPublicLawyersResponse,
  LawyerItem,
  LawyerPublicItem,
  LawyerDetailPublicItem,
  LawyerQueryParams,
  CreateLawyerInput,
  UpdateLawyerInput,
  LawyerStatus,
} from "../types/lawyers.types";

const LAWYERS_ADMIN_URL = "/admin/lawyers";
const LAWYERS_PUBLIC_URL = "/lawyers";

export const lawyersService = {
  /** Admin: Lấy danh sách hồ sơ luật sư phân trang */
  getAdminLawyers: async (
    params?: LawyerQueryParams,
  ): Promise<PaginatedLawyersResponse> => {
    const res = await apiClient.get<{ data: PaginatedLawyersResponse }>(
      LAWYERS_ADMIN_URL,
      { params },
    );
    return res.data.data;
  },

  /** Admin: Chi tiết một hồ sơ luật sư */
  getAdminLawyerDetail: async (id: string): Promise<LawyerItem> => {
    const res = await apiClient.get<{ data: LawyerItem }>(
      `${LAWYERS_ADMIN_URL}/${id}`,
    );
    return res.data.data;
  },

  /** Admin: Tạo mới hồ sơ luật sư */
  createLawyer: async (payload: CreateLawyerInput): Promise<LawyerItem> => {
    const res = await apiClient.post<{ data: LawyerItem }>(
      LAWYERS_ADMIN_URL,
      payload,
    );
    return res.data.data;
  },

  /** Admin: Cập nhật hồ sơ luật sư */
  updateLawyer: async (
    id: string,
    payload: UpdateLawyerInput,
  ): Promise<LawyerItem> => {
    const res = await apiClient.patch<{ data: LawyerItem }>(
      `${LAWYERS_ADMIN_URL}/${id}`,
      payload,
    );
    return res.data.data;
  },

  /** Admin: Đổi nhanh trạng thái hiển thị */
  updateStatus: async (
    id: string,
    status: LawyerStatus,
  ): Promise<LawyerItem> => {
    const res = await apiClient.patch<{ data: LawyerItem }>(
      `${LAWYERS_ADMIN_URL}/${id}/status`,
      { status },
    );
    return res.data.data;
  },

  /** Admin: Đổi thứ tự hiển thị */
  reorderLawyers: async (ids: string[]): Promise<void> => {
    await apiClient.patch(`${LAWYERS_ADMIN_URL}/reorder`, { ids });
  },

  /** Admin: Xóa mềm hồ sơ luật sư */
  deleteLawyer: async (id: string): Promise<void> => {
    await apiClient.delete(`${LAWYERS_ADMIN_URL}/${id}`);
  },

  /** Public: Lấy danh sách luật sư công khai */
  getPublicLawyers: async (
    lang = "vi",
    group?: string,
    limit = 500,
  ): Promise<LawyerPublicItem[]> => {
    const res = await apiClient.get<{
      data: { items: LawyerPublicItem[] } | LawyerPublicItem[];
    }>(LAWYERS_PUBLIC_URL, {
      params: { lang, teamGroup: group, limit },
    });
    // BE trả về PaginatedResponse { items, pagination } hoặc plain array
    const payload = res.data.data;
    if (Array.isArray(payload)) return payload;
    if (payload && "items" in payload && Array.isArray(payload.items))
      return payload.items;
    return [];
  },

  /** Public: Chi tiết luật sư theo slug */
  getPublicLawyerDetail: async (
    slug: string,
    lang = "vi",
  ): Promise<LawyerDetailPublicItem> => {
    const res = await apiClient.get<{ data: LawyerDetailPublicItem }>(
      `${LAWYERS_PUBLIC_URL}/${slug}`,
      {
        params: { lang },
      },
    );
    return res.data.data;
  },

  /** Public: Lấy danh sách luật sư nổi bật */
  getFeaturedPublic: async (lang = "vi", limit = 500): Promise<LawyerPublicItem[]> => {
    const res = await apiClient.get<{
      data: { items: LawyerPublicItem[] } | LawyerPublicItem[];
    }>(`${LAWYERS_PUBLIC_URL}/featured`, {
      params: { lang, limit },
    });
    // BE trả về PaginatedResponse { items, pagination } hoặc plain array
    const payload = res.data.data;
    if (Array.isArray(payload)) return payload;
    if (payload && "items" in payload && Array.isArray(payload.items))
      return payload.items;
    return [];
  },

  /** Public: Lấy danh sách luật sư phân trang chuyên dụng cho Book Section */
  getBookLawyers: async (
    params: { lang?: string; page?: number; limit?: number; teamGroup?: string } = {},
  ): Promise<PaginatedPublicLawyersResponse> => {
    const { lang = "vi", page = 1, limit = 24, teamGroup } = params;
    const res = await apiClient.get<{
      data: PaginatedPublicLawyersResponse;
    }>(`${LAWYERS_PUBLIC_URL}/book`, {
      params: { lang, page, limit, teamGroup: teamGroup || undefined },
    });
    return res.data.data;
  },
};
