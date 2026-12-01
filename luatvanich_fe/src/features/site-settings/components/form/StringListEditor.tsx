"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface StringListEditorProps {
  label: string;
  items: string[];
  onChange: (nextItems: string[]) => void;
  placeholder?: string;
  addButtonLabel?: string;
  multiline?: boolean;
  isHanzi?: boolean;
  className?: string;
}

export function StringListEditor({
  label,
  items = [],
  onChange,
  placeholder = "Nhập nội dung...",
  addButtonLabel = "Thêm dòng",
  multiline = false,
  isHanzi = false,
  className,
}: StringListEditorProps) {
  const handleAdd = () => {
    onChange([...items, ""]);
  };

  const handleUpdate = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  };

  const handleRemove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-semibold text-vanich-navy-deep">
          {label} ({items.length})
        </label>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold text-vanich-navy-deep bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
        >
          <Plus className="size-3" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      <div className="space-y-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-1.5">
            <span className="text-[10px] font-mono text-slate-400 pt-2 w-4 shrink-0 text-right">
              {idx + 1}.
            </span>
            {multiline ? (
              <textarea
                rows={2}
                value={item}
                onChange={(e) => handleUpdate(idx, e.target.value)}
                placeholder={placeholder}
                className={cn(
                  "flex-1 text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white focus:outline-none focus:ring-1 focus:ring-vanich-red-deep resize-y",
                  isHanzi && "font-hanzi",
                )}
              />
            ) : (
              <input
                type="text"
                value={item}
                onChange={(e) => handleUpdate(idx, e.target.value)}
                placeholder={placeholder}
                className={cn(
                  "flex-1 text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white focus:outline-none focus:ring-1 focus:ring-vanich-red-deep",
                  isHanzi && "font-hanzi",
                )}
              />
            )}
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              title="Xóa dòng"
              className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer shrink-0"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
