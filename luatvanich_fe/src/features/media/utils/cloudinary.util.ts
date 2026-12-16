/**
 * Trích xuất public_id (key) từ URL ảnh Cloudinary
 * Hỗ trợ cả URL có version tag (v174000/) hoặc transformation tags trước version.
 * Ví dụ:
 * https://res.cloudinary.com/luatvanich/image/upload/v174000/luatvanich/offices/abc.webp
 * -> "luatvanich/offices/abc"
 */
export function extractCloudinaryKey(url?: string | null): string | null {
  if (!url || typeof url !== "string") return null;
  // S3/MinIO keys are relative to the configured public bucket URL, including extension.
  try {
    const parsed = new URL(url);
    const base = process.env.NEXT_PUBLIC_S3_PUBLIC_URL;
    if (base) {
      const root = new URL(base);
      const prefix = root.pathname.replace(/\/$/, "") + "/";
      if (parsed.origin === root.origin && parsed.pathname.startsWith(prefix)) {
        return decodeURIComponent(parsed.pathname.slice(prefix.length)) || null;
      }
    }
    if (parsed.hostname !== "res.cloudinary.com") return null;
  } catch { return null; }

  try {
    const parts = url.split("/upload/");
    if (parts.length < 2) return null;

    let afterUpload = parts[1].split("?")[0];

    // Nếu có version tag (v1234567/), public_id nằm ngay sau nó
    const versionMatch = afterUpload.match(/(?:^|\/)v\d+\/(.+)$/);
    if (versionMatch) {
      afterUpload = versionMatch[1];
    }

    // Bỏ đuôi mở rộng file (.jpg, .png, .webp,...)
    const lastDotIndex = afterUpload.lastIndexOf(".");
    if (lastDotIndex === -1) return afterUpload || null;

    return afterUpload.substring(0, lastDotIndex) || null;
  } catch {
    return null;
  }
}

/**
 * Đếm số lần một Cloudinary public_id xuất hiện trong object/array (hữu ích khi kiểm tra ảnh dùng chung)
 */
export function countCloudinaryKeyOccurrences(value: unknown, targetKey: string): number {
  if (!targetKey || value === null || value === undefined) return 0;

  if (typeof value === "string") {
    return extractCloudinaryKey(value) === targetKey ? 1 : 0;
  }

  let count = 0;
  if (Array.isArray(value)) {
    for (const item of value) {
      count += countCloudinaryKeyOccurrences(item, targetKey);
    }
    return count;
  }

  if (typeof value === "object") {
    for (const val of Object.values(value as Record<string, unknown>)) {
      count += countCloudinaryKeyOccurrences(val, targetKey);
    }
  }

  return count;
}
