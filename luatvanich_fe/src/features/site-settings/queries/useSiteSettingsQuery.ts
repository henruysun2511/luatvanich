import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { siteSettingsService } from "../services/site-settings.service";
import { DEFAULT_SITE_SETTINGS, SiteSettingsState, SiteSettingKey } from "../types/site-settings.types";
import { toast } from "sonner";

export const SITE_SETTINGS_KEYS = {
  all: ["site-settings"] as const,
  public: (group?: string) => ["site-settings", "public", group ?? "all"] as const,
  admin: () => ["site-settings", "admin"] as const,
};

/**
 * Hook cho các trang Public (Home, About, Layout Header/Footer).
 * Nếu server không phản hồi, tự động dùng DEFAULT_SITE_SETTINGS ngay lập tức.
 */
export function useSiteSettings(group?: string, initialData?: SiteSettingsState) {
  return useQuery<SiteSettingsState>({
    queryKey: SITE_SETTINGS_KEYS.public(group),
    queryFn: () => siteSettingsService.getPublicSettings(group),
    initialData,
    placeholderData: initialData ?? DEFAULT_SITE_SETTINGS,
    staleTime: 30 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}

/**
 * Hook cho trang Admin Editor lấy cấu hình hiện hành từ Database
 */
export function useAdminSiteSettings() {
  return useQuery<SiteSettingsState>({
    queryKey: SITE_SETTINGS_KEYS.admin(),
    queryFn: () => siteSettingsService.getAdminSettings(),
    staleTime: 1 * 60 * 1000,
  });
}

/**
 * Hook cập nhật một khối cấu hình
 */
export function useUpdateSiteSetting() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ key, value, description }: { key: SiteSettingKey; value: any; description?: string }) =>
      siteSettingsService.updateSetting(key, value, description),
    onSuccess: (_, variables) => {
      toast.success(`Đã lưu cấu hình [${variables.key}] thành công!`);
      queryClient.invalidateQueries({ queryKey: SITE_SETTINGS_KEYS.all });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Không thể cập nhật cấu hình.");
    },
  });
}

/**
 * Hook lưu toàn bộ các thay đổi
 */
export function useBatchUpdateSiteSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (settings: Partial<SiteSettingsState>) =>
      siteSettingsService.batchUpdateSettings(settings),
    onSuccess: () => {
      toast.success("Đã lưu toàn bộ cấu hình website thành công!");
      queryClient.invalidateQueries({ queryKey: SITE_SETTINGS_KEYS.all, refetchType: "all" });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Lỗi lưu hàng loạt cấu hình.");
    },
  });
}

/**
 * Hook khôi phục mặc định (Reset to constant)
 */
export function useResetSiteSetting() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (key: SiteSettingKey) => siteSettingsService.resetSettingToDefault(key),
    onSuccess: (_, key) => {
      toast.success(`Đã khôi phục khối [${key}] về mặc định của hệ thống!`);
      queryClient.invalidateQueries({ queryKey: SITE_SETTINGS_KEYS.all });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Không thể khôi phục mặc định.");
    },
  });
}
