import { apiClient } from "@/lib/axios";
import { DEFAULT_SEO_STATE, type SeoState } from "@/constants";
import { resolveSeoState } from "../utils/seo-fallback.util";

export const seoService = {
  /**
   * Lấy cấu hình SEO public phía client (tự động fallback nếu server lỗi)
   */
  getPublicSeo: async (): Promise<SeoState> => {
    try {
      const res = await apiClient.get<{ data: any }>("/seo/public");
      return resolveSeoState(res.data?.data ?? res.data);
    } catch {
      return DEFAULT_SEO_STATE;
    }
  },

  /**
   * Lấy cấu hình SEO cho Admin Editor (tự động fallback về constants gốc nếu server lỗi)
   */
  getAdminSeo: async (): Promise<SeoState> => {
    try {
      const res = await apiClient.get<{ data: any }>("/admin/seo");
      return resolveSeoState(res.data?.data ?? res.data);
    } catch (err) {
      console.warn("Không thể tải cấu hình SEO từ server, dùng fallback constants:", err);
      return DEFAULT_SEO_STATE;
    }
  },

  /**
   * Lưu toàn bộ cấu hình SEO (global, schema, robots & page metas)
   */
  batchUpdateSeo: async (state: SeoState): Promise<SeoState> => {
    const payload = {
      configs: state.configs,
      pages: Object.values(state.pages),
    };
    const res = await apiClient.put<{ data: any }>("/admin/seo/batch", payload);
    return resolveSeoState(res.data?.data ?? res.data);
  },
};
