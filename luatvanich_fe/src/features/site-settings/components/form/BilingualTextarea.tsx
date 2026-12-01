"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface BilingualValue {
  vi: string;
  zh: string;
}

interface BilingualTextareaProps {
  label: string;
  value: BilingualValue | undefined;
  onChange: (val: BilingualValue) => void;
  rows?: number;
  placeholderVi?: string;
  placeholderZh?: string;
  description?: string;
  className?: string;
}

export function BilingualTextarea({
  label,
  value = { vi: "", zh: "" },
  onChange,
  rows = 3,
  placeholderVi = "Nhập nội dung tiếng Việt...",
  placeholderZh = "输入中文内容...",
  description,
  className,
}: BilingualTextareaProps) {
  const [activeLang, setActiveLang] = useState<"vi" | "zh">("vi");

  const handleViChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({
      vi: e.target.value,
      zh: value?.zh || "",
    });
  };

  const handleZhChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({
      vi: value?.vi || "",
      zh: e.target.value,
    });
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-vanich-navy-deep">{label}</label>
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setActiveLang("vi")}
            className={cn(
              "px-2 py-0.5 rounded transition-all cursor-pointer",
              activeLang === "vi"
                ? "bg-white text-vanich-red-deep shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            🇻🇳 VI
          </button>
          <button
            type="button"
            onClick={() => setActiveLang("zh")}
            className={cn(
              "px-2 py-0.5 rounded transition-all cursor-pointer",
              activeLang === "zh"
                ? "bg-white text-vanich-red-deep shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            🇨🇳 ZH
          </button>
        </div>
      </div>

      {description && <p className="text-[11px] text-slate-500">{description}</p>}

      <div className="relative">
        {activeLang === "vi" ? (
          <textarea
            rows={rows}
            value={value?.vi || ""}
            onChange={handleViChange}
            placeholder={placeholderVi}
            className="w-full text-xs px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-vanich-red-deep focus:border-vanich-red-deep bg-white resize-y"
          />
        ) : (
          <textarea
            rows={rows}
            value={value?.zh || ""}
            onChange={handleZhChange}
            placeholder={placeholderZh}
            className="w-full text-xs px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-vanich-red-deep focus:border-vanich-red-deep bg-white resize-y font-hanzi"
          />
        )}
      </div>
    </div>
  );
}
