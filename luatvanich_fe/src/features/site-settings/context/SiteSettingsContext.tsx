"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { mediaService, extractCloudinaryKey, countCloudinaryKeyOccurrences } from "@/features/media";
import type { MediaFolder } from "@/features/media";
import { DEFAULT_SITE_SETTINGS, SiteSettingsState, SiteSettingKey } from "../types/site-settings.types";

export interface SiteSettingsContextValue {
  settings: SiteSettingsState;
  lang: string;
  isZh: boolean;
  isDraft?: boolean;
  isDirty?: boolean;
  updateDraft?: (key: SiteSettingKey, value: any) => void;
  updateMultipleDraft?: (patch: Partial<SiteSettingsState>) => void;
  resetDraft?: (key?: SiteSettingKey) => Promise<void>;
  discardDraft?: () => Promise<void>;
  commitDraft?: () => void;
  uploadSettingImage?: (file: File, previousUrl?: string, folder?: MediaFolder | string) => Promise<string>;
  removeSettingImage?: (currentUrl?: string) => Promise<void>;
}

const SiteSettingsContext = createContext<SiteSettingsContextValue>({
  settings: DEFAULT_SITE_SETTINGS,
  lang: "vi",
  isZh: false,
});

export interface SiteSettingsProviderProps {
  children: React.ReactNode;
  initialSettings?: Partial<SiteSettingsState>;
  customLang?: string;
  isDraftMode?: boolean;
}

export function SiteSettingsProvider({
  children,
  initialSettings,
  customLang,
  isDraftMode = false,
}: SiteSettingsProviderProps) {
  const params = useParams();
  const routeLang = (params?.lang as string) || "vi";
  const activeLang = customLang || routeLang;
  const isZh = activeLang === "zh-CN" || activeLang === "zh";

  const savedSnapshotRef = useRef<SiteSettingsState>({
    ...DEFAULT_SITE_SETTINGS,
    ...initialSettings,
  });

  const [draftSettings, setDraftSettings] = useState<SiteSettingsState>(() => ({
    ...DEFAULT_SITE_SETTINGS,
    ...initialSettings,
  }));

  const [isDirty, setIsDirty] = useState(false);
  const isDirtyRef = useRef(false);
  isDirtyRef.current = isDirty;

  // Đồng bộ khi initialSettings tải xong hoặc cập nhật (chỉ ghi đè khi chưa sửa nháp)
  useEffect(() => {
    if (initialSettings && !isDirtyRef.current) {
      const merged = {
        ...DEFAULT_SITE_SETTINGS,
        ...initialSettings,
      };
      savedSnapshotRef.current = merged;
      setDraftSettings(merged);
    }
  }, [initialSettings]);

  // Theo dõi các key Cloudinary vừa upload tạm trong phiên chỉnh sửa này (chưa bấm Lưu)
  const transientKeysRef = useRef<Set<string>>(new Set());

  const draftRef = useRef(draftSettings);
  draftRef.current = draftSettings;

  // Dọn dẹp toàn bộ ảnh tạm trên Cloudinary nếu thoát trang mà chưa Lưu
  useEffect(() => {
    if (!isDraftMode) return;
    const transientSet = transientKeysRef.current;
    return () => {
      if (transientSet.size > 0) {
        for (const key of transientSet) {
          void mediaService.delete(key).catch(() => {});
        }
        transientSet.clear();
      }
    };
  }, [isDraftMode]);

  const rollbackTransientUploads = useCallback(async () => {
    if (transientKeysRef.current.size === 0) return;
    const keys = Array.from(transientKeysRef.current);
    transientKeysRef.current.clear();
    await Promise.allSettled(keys.map((key) => mediaService.delete(key)));
  }, []);

  const updateDraft = useCallback((key: SiteSettingKey, value: any) => {
    setDraftSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
    setIsDirty(true);
  }, []);

  const updateMultipleDraft = useCallback((patch: Partial<SiteSettingsState>) => {
    setDraftSettings((prev) => ({
      ...prev,
      ...patch,
    }));
    setIsDirty(true);
  }, []);

  const resetDraft = useCallback(
    async (key?: SiteSettingKey) => {
      if (key) {
        setDraftSettings((prev) => ({
          ...prev,
          [key]: DEFAULT_SITE_SETTINGS[key],
        }));
        setIsDirty(true);
      } else {
        await rollbackTransientUploads();
        setDraftSettings(DEFAULT_SITE_SETTINGS);
        setIsDirty(true);
      }
    },
    [rollbackTransientUploads],
  );

  const discardDraft = useCallback(async () => {
    await rollbackTransientUploads();
    setDraftSettings(savedSnapshotRef.current);
    setIsDirty(false);
  }, [rollbackTransientUploads]);

  const commitDraft = useCallback(() => {
    transientKeysRef.current.clear();
    savedSnapshotRef.current = draftRef.current;
    setIsDirty(false);
  }, []);

  const uploadSettingImage = useCallback(
    async (
      file: File,
      previousUrl?: string,
      folder: MediaFolder | string = "settings",
    ): Promise<string> => {
      const result = await mediaService.upload(file, folder);

      // Nếu ảnh trước đó là ảnh upload tạm trong phiên này (chưa lưu) -> xóa ngay khỏi Cloudinary
      const prevKey = extractCloudinaryKey(previousUrl);
      if (
        prevKey &&
        prevKey !== result.key &&
        transientKeysRef.current.has(prevKey) &&
        countCloudinaryKeyOccurrences(draftRef.current, prevKey) <= 1
      ) {
        transientKeysRef.current.delete(prevKey);
        void mediaService.delete(prevKey).catch(() => {});
      }

      transientKeysRef.current.add(result.key);
      return result.url;
    },
    [],
  );

  const removeSettingImage = useCallback(async (currentUrl?: string) => {
    const key = extractCloudinaryKey(currentUrl);
    if (
      key &&
      transientKeysRef.current.has(key) &&
      countCloudinaryKeyOccurrences(draftRef.current, key) <= 1
    ) {
      transientKeysRef.current.delete(key);
      await mediaService.delete(key).catch(() => {});
    }
    // Ghi chú: Nếu là ảnh đã lưu trong DB trước đó, Backend sẽ tự động xóa khỏi Cloudinary
    // khi người dùng bấm "Lưu tất cả thay đổi" (tránh hỏng site đang chạy nếu người dùng đổi ý không lưu).
  }, []);

  const value = useMemo<SiteSettingsContextValue>(() => {
    return {
      settings: draftSettings,
      lang: activeLang,
      isZh,
      isDraft: isDraftMode,
      isDirty,
      updateDraft: isDraftMode ? updateDraft : undefined,
      updateMultipleDraft: isDraftMode ? updateMultipleDraft : undefined,
      resetDraft: isDraftMode ? resetDraft : undefined,
      discardDraft: isDraftMode ? discardDraft : undefined,
      commitDraft: isDraftMode ? commitDraft : undefined,
      uploadSettingImage: isDraftMode ? uploadSettingImage : undefined,
      removeSettingImage: isDraftMode ? removeSettingImage : undefined,
    };
  }, [
    draftSettings,
    activeLang,
    isZh,
    isDraftMode,
    isDirty,
    updateDraft,
    updateMultipleDraft,
    resetDraft,
    discardDraft,
    commitDraft,
    uploadSettingImage,
    removeSettingImage,
  ]);

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

/**
 * Hook truy xuất toàn bộ Site Settings Context
 */
export function useSiteSettingsContext() {
  return useContext(SiteSettingsContext);
}

/**
 * Hook lấy một khối cấu hình cụ thể với cơ chế Auto-Fallback tuyệt đối
 */
export function useSiteSetting<K extends SiteSettingKey>(key: K): SiteSettingsState[K] {
  const ctx = useContext(SiteSettingsContext);
  return (ctx?.settings?.[key] ?? DEFAULT_SITE_SETTINGS[key]) as SiteSettingsState[K];
}

/**
 * Hook lấy ngôn ngữ hiện thời với ưu tiên Context preview > Route params
 */
export function useSiteLang() {
  const ctx = useContext(SiteSettingsContext);
  const params = useParams();
  const routeLang = (params?.lang as string) || "vi";

  const lang = ctx?.lang || routeLang;
  const isZh = lang === "zh-CN" || lang === "zh";

  return { lang, isZh };
}
