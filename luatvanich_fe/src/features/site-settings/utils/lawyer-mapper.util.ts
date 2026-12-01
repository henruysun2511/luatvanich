import type { LawyerItem, LawyerTeamGroup } from "@/features/lawyers/types/lawyers.types";

export interface ExtractedLawyerIdentity {
  lawyerId: string;
  slug: string;
  name: string;
  zhName: string;
  portrait: string;
  teamGroup: LawyerTeamGroup;
}

/**
 * Trích xuất Tên, Tên Trung Quốc, Ảnh đại diện (và ID/slug tham chiếu) từ bản ghi bảng `lawyers`.
 * Không lấy `bio` dài để người dùng tự nhập mô tả ngắn gọn phù hợp giao diện Trang chủ.
 */
export function extractLawyerIdentity(lawyer: LawyerItem): ExtractedLawyerIdentity {
  const viTrans = lawyer.translations?.find((t) => t.languageCode === "vi");
  const zhTrans = lawyer.translations?.find((t) => t.languageCode === "zh-CN");

  const name =
    viTrans?.fullName?.trim() ||
    viTrans?.latinName?.trim() ||
    zhTrans?.latinName?.trim() ||
    zhTrans?.fullName?.trim() ||
    "";

  const zhName = zhTrans?.fullName?.trim() || "";
  const slug = viTrans?.slug || zhTrans?.slug || "";
  const portrait = lawyer.avatarUrl || "";

  return {
    lawyerId: lawyer.id,
    slug,
    name,
    zhName,
    portrait,
    teamGroup: lawyer.teamGroup,
  };
}

export const LAWYER_TEAM_GROUP_LABELS: Record<LawyerTeamGroup, string> = {
  core_leadership: "Ban lãnh đạo",
  chinese_team: "Phía Trung Quốc",
  vietnamese_team: "Phía Việt Nam",
  external_affairs: "Đối ngoại",
  senior_advisor: "Cố vấn cấp cao",
};
