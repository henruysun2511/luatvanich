import type { BilingualText, HomeTeamGroup, HomeTeamMember } from "@/constants";
import {
  DEFAULT_SITE_SETTINGS,
  SiteSettingKey,
  SiteSettingsState,
} from "../types/site-settings.types";

function ensureBilingual(val: unknown, fallback: BilingualText = { vi: "", zh: "" }): BilingualText {
  if (!val || typeof val !== "object") return { ...fallback };
  const obj = val as Record<string, unknown>;
  return {
    vi: typeof obj.vi === "string" ? obj.vi : fallback.vi,
    zh: typeof obj.zh === "string" ? obj.zh : fallback.zh,
  };
}

/**
 * Deep merge giá trị từ server với fallback constants gốc.
 * - Mọi primitive/object thiếu hoặc sai kiểu đều rơi về fallback trong src/constants.
 * - Mảng từ server được giữ nguyên để hỗ trợ thêm/sửa/xóa item trong Admin.
 */
export function deepMergeFallback<T>(remote: any, fallback: T): T {
  if (remote === null || remote === undefined) {
    return fallback;
  }

  if (typeof fallback !== "object" || fallback === null) {
    return (typeof remote === typeof fallback ? remote : fallback) as T;
  }

  if (Array.isArray(fallback)) {
    if (Array.isArray(remote)) {
      return remote as T;
    }
    return fallback;
  }

  const result: Record<string, any> = { ...(fallback as Record<string, any>) };
  for (const key of Object.keys(fallback as Record<string, any>)) {
    if (key in remote) {
      result[key] = deepMergeFallback(remote[key], (fallback as Record<string, any>)[key]);
    }
  }

  // Giữ lại các key mở rộng hợp lệ từ server (VD: extraMilestones, lawyerId, slug)
  for (const key of Object.keys(remote)) {
    if (!(key in result) && remote[key] !== undefined) {
      result[key] = remote[key];
    }
  }

  return result as T;
}

/**
 * Chuẩn hóa cấu trúc `home_team` để các item thêm/sửa từ Admin không bị thiếu sub-field khi render public.
 */
function normalizeHomeTeam(team: SiteSettingsState["home_team"]): SiteSettingsState["home_team"] {
  const groups: HomeTeamGroup[] = Array.isArray(team.groups)
    ? team.groups.map((group) => ({
        labelVi: typeof group?.labelVi === "string" ? group.labelVi : "",
        labelZh: typeof group?.labelZh === "string" ? group.labelZh : "",
        gridClass: typeof group?.gridClass === "string" && group.gridClass ? group.gridClass : "tg",
        members: Array.isArray(group?.members)
          ? group.members.map(
              (m, idx): HomeTeamMember => ({
                id: typeof m?.id === "string" && m.id ? m.id : `member_${idx}`,
                lawyerId: typeof m?.lawyerId === "string" ? m.lawyerId : undefined,
                slug: typeof m?.slug === "string" ? m.slug : undefined,
                name: typeof m?.name === "string" ? m.name : "",
                zhName: typeof m?.zhName === "string" ? m.zhName : "",
                role: ensureBilingual(m?.role),
                bio: ensureBilingual(m?.bio),
                portrait: typeof m?.portrait === "string" ? m.portrait : "",
              }),
            )
          : [],
      }))
    : DEFAULT_SITE_SETTINGS.home_team.groups;

  return {
    ...team,
    groups,
  };
}

/**
 * Chuẩn hóa dữ liệu thô từ API (/site-settings/public hoặc /admin/site-settings)
 * thành đối tượng SiteSettingsState đầy đủ, luôn có fallback từ folder constants.
 */
export function resolveSiteSettings(apiResponse: any): SiteSettingsState {
  if (!apiResponse || typeof apiResponse !== "object") {
    return DEFAULT_SITE_SETTINGS;
  }

  // Hỗ trợ trường hợp nhận nguyên envelope { data: ... }
  const payload =
    "data" in apiResponse &&
    apiResponse.data &&
    typeof apiResponse.data === "object" &&
    !("site_info" in apiResponse) &&
    !("home" in apiResponse)
      ? apiResponse.data
      : apiResponse;

  const resolved: Record<string, any> = { ...DEFAULT_SITE_SETTINGS };
  const flattened: Record<string, any> = {};

  for (const [k, v] of Object.entries(payload)) {
    if (
      v &&
      typeof v === "object" &&
      !Array.isArray(v) &&
      !("vi" in v) &&
      (k === "site" || k === "layout" || k === "home" || k === "about")
    ) {
      Object.assign(flattened, v);
    } else {
      flattened[k] = v;
    }
  }

  for (const key of Object.keys(DEFAULT_SITE_SETTINGS) as SiteSettingKey[]) {
    if (flattened[key] !== undefined && flattened[key] !== null) {
      resolved[key] = deepMergeFallback(flattened[key], DEFAULT_SITE_SETTINGS[key]);
    }
  }

  resolved.home_team = normalizeHomeTeam(resolved.home_team);

  return resolved as SiteSettingsState;
}
