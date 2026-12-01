"use client";

import React, { useRef, useState } from "react";
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Eye,
  RotateCcw,
  Loader2,
  Cloud,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/axios";
import { useSiteSettingsContext } from "../../context/SiteSettingsContext";
import { extractCloudinaryKey, type MediaFolder } from "@/features/media";

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  defaultValue?: string;
  folder?: MediaFolder | string;
  description?: string;
  className?: string;
}

export function ImagePickerField({
  label,
  value,
  onChange,
  defaultValue,
  folder = "settings",
  description,
  className,
}: ImagePickerFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const { uploadSettingImage, removeSettingImage } = useSiteSettingsContext();
  const isCloudinary = Boolean(extractCloudinaryKey(value));

  const processUpload = async (file: File) => {
    if (!uploadSettingImage) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP, SVG).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Kích thước ảnh tối đa 10MB.");
      return;
    }

    try {
      setIsUploading(true);
      const uploadedUrl = await uploadSettingImage(file, value, folder);
      onChange(uploadedUrl);
      toast.success("Đã tải ảnh lên Cloudinary thành công!");
    } catch (err) {
      toast.error("Tải ảnh lên thất bại", {
        description: extractErrorMessage(err, "Không thể tải ảnh lên Cloudinary."),
      });
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await processUpload(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (isUploading || isRemoving) return;
    const file = e.dataTransfer.files?.[0];
    if (file) await processUpload(file);
  };

  const handleRemove = async () => {
    if (!value) return;
    try {
      setIsRemoving(true);
      if (removeSettingImage) {
        await removeSettingImage(value);
      }
      onChange("");
      toast.success(
        isCloudinary
          ? "Đã gỡ ảnh (ảnh cũ trên Cloudinary sẽ được dọn sạch khi Lưu)."
          : "Đã xóa đường dẫn ảnh.",
      );
    } finally {
      setIsRemoving(false);
    }
  };

  const handleRestoreDefault = async () => {
    if (!defaultValue) return;
    try {
      setIsRemoving(true);
      if (removeSettingImage && value) {
        await removeSettingImage(value);
      }
      onChange(defaultValue);
      toast.info("Đã khôi phục ảnh mặc định của hệ thống.");
    } finally {
      setIsRemoving(false);
    }
  };

  const busy = isUploading || isRemoving;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-vanich-navy-deep flex items-center gap-1.5">
          <span>{label}</span>
          {isCloudinary && (
            <span
              title="Ảnh đang lưu trữ trên Cloudinary"
              className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200"
            >
              <Cloud className="size-2.5" /> Cloudinary
            </span>
          )}
        </label>

        {defaultValue && value !== defaultValue && (
          <button
            type="button"
            onClick={handleRestoreDefault}
            disabled={busy}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-vanich-navy-deep transition-colors cursor-pointer"
            title="Khôi phục ảnh mặc định ban đầu"
          >
            <RotateCcw className="size-3" />
            <span>Mặc định</span>
          </button>
        )}
      </div>

      {description && <p className="text-[11px] text-slate-500">{description}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleFileChange}
        disabled={busy}
      />

      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          if (!busy) setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        className={cn(
          "relative rounded-lg border p-2.5 transition-all bg-slate-50/70",
          isDragOver
            ? "border-vanich-gold bg-amber-50/50 ring-2 ring-vanich-gold/30"
            : "border-slate-200 hover:border-slate-300",
        )}
      >
        <div className="flex items-start gap-3">
          {/* Preview Thumbnail */}
          <div className="relative size-16 shrink-0 rounded-md border border-slate-200 bg-white overflow-hidden flex items-center justify-center group">
            {value ? (
              <>
                <img
                  src={value}
                  alt={label}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/brand/logo-wanyi-full.png";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                  title="Xem ảnh lớn"
                >
                  <Eye className="size-4" />
                </button>
              </>
            ) : (
              <ImageIcon className="size-5 text-slate-400" />
            )}

            {busy && (
              <div className="absolute inset-0 bg-white/85 flex items-center justify-center">
                <Loader2 className="size-4 animate-spin text-vanich-red-deep" />
              </div>
            )}
          </div>

          {/* Controls + URL Input */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold bg-white border border-slate-300 hover:border-vanich-navy-deep text-vanich-navy-deep rounded-md shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isUploading ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <Upload className="size-3" />
                )}
                <span>{value ? "Tải ảnh thay thế" : "Tải ảnh lên Cloudinary"}</span>
              </button>

              {value && (
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    disabled={busy}
                    className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-medium bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-md transition-colors cursor-pointer"
                  >
                    <Eye className="size-3" />
                    <span>Xem</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRemove}
                    disabled={busy}
                    className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-medium bg-white border border-red-200 hover:bg-red-50 text-red-600 rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    title="Xóa ảnh hiện tại"
                  >
                    <Trash2 className="size-3" />
                    <span>Xóa ảnh</span>
                  </button>
                </>
              )}
            </div>

            <input
              type="text"
              value={value || ""}
              onChange={(e) => onChange(e.target.value)}
              disabled={busy}
              placeholder="Hoặc dán URL ảnh (/images/... hoặc https://res.cloudinary.com/...)"
              className="w-full text-[11px] font-mono px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-vanich-red-deep focus:border-vanich-red-deep bg-white text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Modal xem ảnh lớn */}
      {value && (
        <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
          <DialogContent className="max-w-3xl p-2 bg-black/90 border-slate-800">
            <DialogTitle className="sr-only">Xem trước: {label}</DialogTitle>
            <div className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={value}
                alt={label}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
