import { apiClient } from "@/lib/axios";
import { DEFAULT_SITE_SETTINGS, SiteSettingsState, SiteSettingKey } from "../types/site-settings.types";
import { resolveSiteSettings } from "../utils/fallback.util";

export const siteSettingsService = {
  /**
   * Lấy cấu hình public phía Client (tự động fallback về constants nếu API lỗi).
   */
  getPublicSettings: async (group?: string): Promise<SiteSettingsState> => {
    try {
      const url = group ? `/site-settings/public/${group}` : "/site-settings/public";
      const res = await apiClient.get<{ data: any }>(url);
      return resolveSiteSettings(res.data?.data ?? res.data);
    } catch (err) {
      console.warn("Không thể tải cấu hình public từ server, sử dụng fallback constants gốc:", err);
      return DEFAULT_SITE_SETTINGS;
    }
  },

  /**
   * Lấy toàn bộ cấu hình cho trang Admin Editor (tự động fallback nếu server lỗi).
   */
  getAdminSettings: async (): Promise<SiteSettingsState> => {
    try {
      const res = await apiClient.get<{ data: any }>("/admin/site-settings");
      return resolveSiteSettings(res.data?.data ?? res.data);
    } catch (err) {
      console.warn("Không thể tải cấu hình admin từ server, sử dụng fallback constants gốc:", err);
      return DEFAULT_SITE_SETTINGS;
    }
  },

  /**
   * Cập nhật một khối cấu hình
   */
  updateSetting: async (key: SiteSettingKey, value: any, description?: string): Promise<void> => {
    await apiClient.put(`/admin/site-settings/${key}`, { value, description });
  },

  /**
   * Cập nhật hàng loạt nhiều khối cấu hình
   */
  batchUpdateSettings: async (settings: Partial<SiteSettingsState>): Promise<void> => {
    await apiClient.put("/admin/site-settings/batch", { settings });
  },

  /**
   * Đặt lại một khối cấu hình về giá trị mặc định của folder constants
   */
  resetSettingToDefault: async (key: SiteSettingKey): Promise<void> => {
    const defaultValue = DEFAULT_SITE_SETTINGS[key];
    await apiClient.put(`/admin/site-settings/${key}`, { value: defaultValue });
  },
};
