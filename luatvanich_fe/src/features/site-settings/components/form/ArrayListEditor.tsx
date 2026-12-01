"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ArrayListEditorProps<T> {
  label?: string;
  description?: string;
  items: T[];
  onChange: (nextItems: T[]) => void;
  createNewItem: () => T;
  getItemTitle: (item: T, index: number) => string;
  renderItem: (
    item: T,
    index: number,
    updateItem: (updated: T) => void,
  ) => React.ReactNode;
  onBeforeRemove?: (item: T, index: number) => Promise<void> | void;
  addButtonLabel?: string;
  minItems?: number;
  defaultOpenFirst?: boolean;
  className?: string;
}

export function ArrayListEditor<T>({
  label,
  description,
  items = [],
  onChange,
  createNewItem,
  getItemTitle,
  renderItem,
  onBeforeRemove,
  addButtonLabel = "Thêm mục mới",
  minItems = 0,
  defaultOpenFirst = false,
  className,
}: ArrayListEditorProps<T>) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(
    defaultOpenFirst && items.length > 0 ? 0 : null,
  );

  const handleAdd = () => {
    const next = [...items, createNewItem()];
    onChange(next);
    setExpandedIndex(next.length - 1);
  };

  const handleRemove = async (idx: number) => {
    if (items.length <= minItems) return;
    const target = items[idx];
    if (onBeforeRemove) {
      await onBeforeRemove(target, idx);
    }
    const next = items.filter((_, i) => i !== idx);
    onChange(next);
    if (expandedIndex === idx) {
      setExpandedIndex(null);
    } else if (expandedIndex !== null && expandedIndex > idx) {
      setExpandedIndex(expandedIndex - 1);
    }
  };

  const handleMove = (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    onChange(next);
    if (expandedIndex === idx) setExpandedIndex(targetIdx);
    else if (expandedIndex === targetIdx) setExpandedIndex(idx);
  };

  const handleUpdateAt = (idx: number, updated: T) => {
    const next = [...items];
    next[idx] = updated;
    onChange(next);
  };

  return (
    <div className={cn("space-y-2.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <div>
          {label && (
            <label className="text-xs font-bold text-vanich-navy-deep block">
              {label} ({items.length})
            </label>
          )}
          {description && (
            <p className="text-[11px] text-slate-500 mt-0.5">{description}</p>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold text-white bg-vanich-navy-deep hover:bg-vanich-navy rounded-md shadow-2xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="size-3.5" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="p-4 text-center border border-dashed border-slate-300 rounded-md bg-slate-50 text-xs text-slate-500">
          Chưa có phần tử nào. Bấm &quot;{addButtonLabel}&quot; để thêm mới.
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-md bg-slate-50/60 overflow-hidden"
              >
                <div className="px-3 py-2 bg-white flex items-center justify-between gap-2 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                    className="flex-1 flex items-center gap-1.5 text-left min-w-0 cursor-pointer"
                  >
                    {isExpanded ? (
                      <ChevronDown className="size-3.5 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronRight className="size-3.5 text-slate-500 shrink-0" />
                    )}
                    <span className="text-[11px] font-bold text-slate-700 truncate">
                      #{idx + 1} · {getItemTitle(item, idx)}
                    </span>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMove(idx, -1)}
                      title="Di chuyển lên"
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="size-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => handleMove(idx, 1)}
                      title="Di chuyển xuống"
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="size-3" />
                    </button>
                    <button
                      type="button"
                      disabled={items.length <= minItems}
                      onClick={() => void handleRemove(idx)}
                      title="Xóa mục này"
                      className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-3 space-y-3 bg-slate-50/70">
                    {renderItem(item, idx, (updated) => handleUpdateAt(idx, updated))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
