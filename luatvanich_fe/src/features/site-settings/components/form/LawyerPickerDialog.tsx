"use client";

import React, { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, User, Check, Loader2, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminLawyers } from "@/features/lawyers/queries/useLawyersQuery";
import type { LawyerItem, LawyerTeamGroup } from "@/features/lawyers/types/lawyers.types";
import {
  extractLawyerIdentity,
  LAWYER_TEAM_GROUP_LABELS,
} from "../../utils/lawyer-mapper.util";

interface LawyerPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  currentLawyerId?: string;
  existingLawyerIds?: string[];
  defaultGroupFilter?: LawyerTeamGroup | "all";
  onSelect: (lawyer: LawyerItem) => void;
}

const FILTER_OPTIONS: { value: LawyerTeamGroup | "all"; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "core_leadership", label: "Ban lãnh đạo" },
  { value: "chinese_team", label: "Phía Trung Quốc" },
  { value: "vietnamese_team", label: "Phía Việt Nam" },
  { value: "external_affairs", label: "Đối ngoại" },
  { value: "senior_advisor", label: "Cố vấn" },
];

export function LawyerPickerDialog({
  open,
  onOpenChange,
  title = "Chọn Luật sư từ Danh bạ",
  description = "Chọn luật sư để tự động điền Tên, Tên Trung Quốc và Ảnh chân dung. Phần mô tả giữ nguyên để bạn tự chỉnh sửa.",
  currentLawyerId,
  existingLawyerIds = [],
  defaultGroupFilter = "all",
  onSelect,
}: LawyerPickerDialogProps) {
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState<LawyerTeamGroup | "all">(defaultGroupFilter);

  const { data, isLoading } = useAdminLawyers({ limit: 200 });
  const lawyers = useMemo(() => data?.items || [], [data]);

  const filteredLawyers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return lawyers.filter((lawyer) => {
      if (groupFilter !== "all" && lawyer.teamGroup !== groupFilter) {
        return false;
      }
      if (!keyword) return true;

      const identity = extractLawyerIdentity(lawyer);
      const viTitle =
        lawyer.translations?.find((t) => t.languageCode === "vi")?.title || "";
      const zhTitle =
        lawyer.translations?.find((t) => t.languageCode === "zh-CN")?.title || "";

      return (
        identity.name.toLowerCase().includes(keyword) ||
        identity.zhName.toLowerCase().includes(keyword) ||
        viTitle.toLowerCase().includes(keyword) ||
        zhTitle.toLowerCase().includes(keyword)
      );
    });
  }, [lawyers, search, groupFilter]);

  const handleChoose = (lawyer: LawyerItem) => {
    onSelect(lawyer);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-3xl max-h-[85vh] flex flex-col p-0 overflow-hidden bg-white">
        <DialogHeader className="px-5 py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <DialogTitle className="text-sm font-bold text-vanich-navy-deep flex items-center gap-2">
            <Users className="size-4 text-vanich-red-deep" />
            <span>{title}</span>
          </DialogTitle>
          {description && (
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          )}
        </DialogHeader>

        {/* Search & Group Filter */}
        <div className="px-5 py-3 border-b border-slate-100 space-y-2.5 shrink-0 bg-white">
          <div className="relative">
            <Search className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên tiếng Việt, tên Trung Quốc hoặc chức danh..."
              className="pl-8 h-8 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setGroupFilter(opt.value)}
                className={cn(
                  "px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer",
                  groupFilter === opt.value
                    ? "bg-vanich-navy-deep text-white border-vanich-navy-deep"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lawyers Grid List */}
        <div className="flex-1 overflow-y-auto p-5 bg-slate-50/50">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-xs text-slate-500 gap-2">
              <Loader2 className="size-6 animate-spin text-vanich-red-deep" />
              <span>Đang tải danh sách luật sư...</span>
            </div>
          ) : filteredLawyers.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-500">
              Không tìm thấy luật sư nào phù hợp.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredLawyers.map((lawyer) => {
                const identity = extractLawyerIdentity(lawyer);
                const isCurrent = Boolean(
                  currentLawyerId && currentLawyerId === lawyer.id,
                );
                const isAlreadyAdded =
                  !isCurrent && existingLawyerIds.includes(lawyer.id);

                return (
                  <button
                    key={lawyer.id}
                    type="button"
                    onClick={() => handleChoose(lawyer)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border text-left transition-all bg-white hover:border-vanich-red-deep hover:shadow-xs cursor-pointer group",
                      isCurrent
                        ? "border-vanich-red-deep ring-1 ring-vanich-red-deep/30 bg-red-50/20"
                        : "border-slate-200",
                    )}
                  >
                    {/* Avatar */}
                    <div className="size-14 shrink-0 rounded-md border border-slate-200 bg-slate-100 overflow-hidden flex items-center justify-center">
                      {identity.portrait ? (
                        <img
                          src={identity.portrait}
                          alt={identity.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="size-6 text-slate-400" />
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-vanich-navy-deep truncate group-hover:text-vanich-red-deep">
                          {identity.name}
                        </span>
                        {identity.zhName && (
                          <span className="text-[11px] font-hanzi font-semibold text-vanich-gold-dark">
                            {identity.zhName}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                          {LAWYER_TEAM_GROUP_LABELS[lawyer.teamGroup] || lawyer.teamGroup}
                        </span>

                        {lawyer.status === "draft" && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-medium">
                            Bản nháp
                          </span>
                        )}

                        {isCurrent && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded bg-red-50 text-vanich-red-deep border border-red-200 font-bold">
                            <Check className="size-2.5" /> Đang chọn
                          </span>
                        )}

                        {isAlreadyAdded && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                            Đã có trong nhóm
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-slate-100 group-hover:bg-vanich-red-deep group-hover:text-white text-slate-700 transition-colors">
                        {isCurrent ? "Giữ lại" : "Chọn"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-slate-200 bg-white flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            Hiển thị {filteredLawyers.length} / {lawyers.length} hồ sơ luật sư
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="h-7 text-xs"
          >
            Đóng
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
