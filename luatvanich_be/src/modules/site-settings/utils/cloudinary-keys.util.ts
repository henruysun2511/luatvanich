/**
 * Trích xuất Cloudinary public_id (key) từ URL Cloudinary.
 * Hỗ trợ cả URL có version tag (v174000/) hoặc transformation tags trước version.
 * Ví dụ:
 * https://res.cloudinary.com/demo/image/upload/v174000/luatvanich/settings/abc.webp
 * -> "luatvanich/settings/abc"
 */
export function extractCloudinaryKeyFromUrl(url: unknown): string | null {
  if (typeof url !== 'string' || !url.includes('cloudinary.com')) {
    return null;
  }

  try {
    const parts = url.split('/upload/');
    if (parts.length < 2) return null;

    let afterUpload = parts[1].split('?')[0];

    // Nếu có segment version (v1234567/), public_id nằm ngay sau segment đó
    const versionMatch = afterUpload.match(/(?:^|\/)v\d+\/(.+)$/);
    if (versionMatch) {
      afterUpload = versionMatch[1];
    }

    const lastDotIndex = afterUpload.lastIndexOf('.');
    if (lastDotIndex === -1) return afterUpload || null;

    return afterUpload.substring(0, lastDotIndex) || null;
  } catch {
    return null;
  }
}

/**
 * Đệ quy thu thập toàn bộ Cloudinary public_id có trong một JSONB object/array.
 */
export function collectCloudinaryKeysFromValue(
  value: unknown,
  result: Set<string> = new Set(),
): Set<string> {
  if (value === null || value === undefined) return result;

  if (typeof value === 'string') {
    const key = extractCloudinaryKeyFromUrl(value);
    if (key) result.add(key);
    return result;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectCloudinaryKeysFromValue(item, result);
    }
    return result;
  }

  if (typeof value === 'object') {
    for (const val of Object.values(value as Record<string, unknown>)) {
      collectCloudinaryKeysFromValue(val, result);
    }
  }

  return result;
}
