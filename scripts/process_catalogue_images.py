import os
import glob
import math
import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

RAW_DIR = "luatvanich_docs/raw_catalogue_extracted"
PUBLIC_DIR = "luatvanich_fe/public/images"
OUTPUT_REPORT = "luatvanich_docs/image_processing_report.txt"

def get_dhash(img_pil, hash_size=8):
    resized = img_pil.convert('L').resize((hash_size + 1, hash_size), Image.Resampling.LANCZOS)
    pixels = np.array(resized)
    diff = pixels[:, 1:] > pixels[:, :-1]
    return diff.flatten()

def hamming_distance(h1, h2):
    return np.count_nonzero(h1 != h2)

def compute_sharpness(img_cv):
    if img_cv is None or img_cv.size == 0:
        return 0.0
    if len(img_cv.shape) == 3:
        if img_cv.shape[2] == 4:
            gray = cv2.cvtColor(img_cv, cv2.COLOR_BGRA2GRAY)
        else:
            gray = cv2.cvtColor(img_cv, cv2.COLOR_BGR2GRAY)
    else:
        gray = img_cv
    return float(cv2.Laplacian(gray, cv2.CV_64F).var())

def enhance_sharpness(img_cv, passes=1):
    """
    Apply professional multi-pass sharpening:
    - LAB CLAHE on L channel for fine document/photo contrast
    - Unsharp Mask (USM) with Gaussian blur
    """
    if img_cv is None:
        return None
    
    has_alpha = False
    alpha_channel = None
    if len(img_cv.shape) == 3 and img_cv.shape[2] == 4:
        has_alpha = True
        alpha_channel = img_cv[:, :, 3]
        bgr = img_cv[:, :, :3]
    else:
        bgr = img_cv

    # Convert to LAB for contrast enhancement
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    
    # Adaptive Histogram Equalization with low clipLimit to avoid noise
    clahe = cv2.createCLAHE(clipLimit=1.6, tileGridSize=(8, 8))
    l_clahe = clahe.apply(l)
    lab_enhanced = cv2.merge((l_clahe, a, b))
    enhanced_bgr = cv2.cvtColor(lab_enhanced, cv2.COLOR_LAB2BGR)

    # Multi-pass Unsharp Masking
    result = enhanced_bgr.copy()
    for p in range(passes):
        # Slightly softer sigma on second pass
        sigma = 1.5 if p == 0 else 1.0
        amount = 1.35 if p == 0 else 1.2
        blurred = cv2.GaussianBlur(result, (0, 0), sigmaX=sigma)
        result = cv2.addWeighted(result, amount, blurred, 1.0 - amount, 0)

    if has_alpha and alpha_channel is not None:
        result = cv2.merge((result[:, :, 0], result[:, :, 1], result[:, :, 2], alpha_channel))
        
    return result

def main():
    print("=== BẮT ĐẦU QUY TRÌNH ĐỐI SOÁT VÀ LÀM NÉT HÌNH ẢNH ===")
    
    # 1. Index existing public images
    existing_images = []
    for root, _, files in os.walk(PUBLIC_DIR):
        for f in files:
            if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
                full_path = os.path.join(root, f)
                rel_path = os.path.relpath(full_path, PUBLIC_DIR).replace('\\', '/')
                try:
                    pil_img = Image.open(full_path)
                    w, h = pil_img.size
                    dh = get_dhash(pil_img)
                    cv_img = cv2.imread(full_path, cv2.IMREAD_UNCHANGED)
                    sharp = compute_sharpness(cv_img)
                    existing_images.append({
                        'path': full_path,
                        'rel_path': rel_path,
                        'filename': f,
                        'w': w,
                        'h': h,
                        'sharpness': sharp,
                        'dhash': dh,
                        'cv_img': cv_img,
                        'size_bytes': os.path.getsize(full_path)
                    })
                except Exception as e:
                    print(f"Error reading existing image {full_path}: {e}")

    print(f"-> Đã quét {len(existing_images)} ảnh hiện có trong {PUBLIC_DIR}")

    # 2. Scan raw extracted images
    raw_images = []
    raw_files = [f for f in os.listdir(RAW_DIR) if f.lower().endswith(('.png', '.jpg', '.jpeg'))]
    for rf in sorted(raw_files):
        full_path = os.path.join(RAW_DIR, rf)
        try:
            pil_img = Image.open(full_path)
            w, h = pil_img.size
            dh = get_dhash(pil_img)
            cv_img = cv2.imread(full_path, cv2.IMREAD_UNCHANGED)
            sharp = compute_sharpness(cv_img)
            raw_images.append({
                'path': full_path,
                'filename': rf,
                'w': w,
                'h': h,
                'sharpness': sharp,
                'dhash': dh,
                'cv_img': cv_img,
                'size_bytes': os.path.getsize(full_path)
            })
        except Exception as e:
            print(f"Error reading raw image {full_path}: {e}")

    print(f"-> Đã đọc {len(raw_images)} ảnh trích xuất từ PDF trong {RAW_DIR}")

    # 3. Pair matching and Enhancement
    report_lines = []
    report_lines.append("BÁO CÁO KẾT QUẢ ĐỐI SOÁT & LÀM NÉT HÌNH ẢNH CATALOGUE VẠN ÍCH\n" + "="*70)
    
    updated_count = 0
    new_added_count = 0
    kept_count = 0

    # Map raw images to existing
    for raw in raw_images:
        best_match = None
        min_dist = 999
        
        for exist in existing_images:
            dist = hamming_distance(raw['dhash'], exist['dhash'])
            if dist < min_dist:
                min_dist = dist
                best_match = exist

        # Threshold for considering images similar: dhash distance <= 12
        is_similar = (best_match is not None and min_dist <= 12)
        
        if is_similar:
            # We found an existing similar image!
            # Compare quality:
            # Quality score accounts for total pixels and sharpness
            raw_score = (raw['w'] * raw['h']) * math.log(max(1.0, raw['sharpness']))
            exist_score = (best_match['w'] * best_match['h']) * math.log(max(1.0, best_match['sharpness']))

            dest_path = best_match['path']
            
            if raw_score >= exist_score:
                chosen_source = "PDF (Bản trích xuất nét hơn)"
                chosen_img = raw['cv_img']
                raw_or_exist = raw
            else:
                chosen_source = "Hiện có (Bản sẵn có nét hơn)"
                chosen_img = best_match['cv_img']
                raw_or_exist = best_match

            # As requested: "chọn bản nét hơn và cũng sẽ làm nét thêm một lần" -> 2 passes
            enhanced = enhance_sharpness(chosen_img, passes=2)
            new_sharp = compute_sharpness(enhanced)
            
            # Save back to existing path
            if dest_path.lower().endswith('.png'):
                cv2.imwrite(dest_path, enhanced, [cv2.IMWRITE_PNG_COMPRESSION, 4])
            else:
                cv2.imwrite(dest_path, enhanced, [cv2.IMWRITE_JPEG_QUALITY, 95])

            updated_count += 1
            msg = (f"[TRÙNG KHỚP - ĐÃ CẬP NHẬT] File: {best_match['rel_path']}\n"
                   f"   Nguồn chọn: {chosen_source}\n"
                   f"   Độ phân giải PDF: {raw['w']}x{raw['h']} (Sharp: {raw['sharpness']:.1f}) | Hiện có: {best_match['w']}x{best_match['h']} (Sharp: {best_match['sharpness']:.1f})\n"
                   f"   Độ nét sau khi làm nét thêm 1 lần: {new_sharp:.1f}\n")
            print(msg)
            report_lines.append(msg)

        else:
            # Image does not exist in public/images -> Enhance with 1 pass
            # Determine appropriate category folder based on filename/dimensions
            enhanced = enhance_sharpness(raw['cv_img'], passes=1)
            new_sharp = compute_sharpness(enhanced)
            
            # Auto categorize:
            w, h = raw['w'], raw['h']
            rf = raw['filename'].lower()
            
            if "p4_" in rf or (300 <= w <= 650 and 300 <= h <= 650):
                subfolder = "lawyers"
            elif "p2_" in rf or "p3_" in rf:
                if w > 1000 and h < 500:
                    subfolder = "office"
                else:
                    subfolder = "awards"
            elif "p6_" in rf:
                subfolder = "projects"
            elif "p7_" in rf or (w > 1200 and h > 700):
                subfolder = "office"
            else:
                subfolder = "licenses"
                
            dest_filename = f"catalogue_{raw['filename']}"
            dest_path = os.path.join(PUBLIC_DIR, subfolder, dest_filename)
            
            if dest_path.lower().endswith('.png'):
                cv2.imwrite(dest_path, enhanced, [cv2.IMWRITE_PNG_COMPRESSION, 4])
            else:
                cv2.imwrite(dest_path, enhanced, [cv2.IMWRITE_JPEG_QUALITY, 95])

            new_added_count += 1
            msg = (f"[ẢNH MỚI - ĐÃ THÊM & LÀM NÉT] File: {subfolder}/{dest_filename}\n"
                   f"   Kích thước: {w}x{h} | Độ nét gốc: {raw['sharpness']:.1f} -> Sau làm nét: {new_sharp:.1f}\n")
            print(msg)
            report_lines.append(msg)

    summary = (f"\n" + "="*70 + f"\nTỔNG KẾT:\n"
               f"- Số ảnh tương đồng được so sánh, chọn bản nét nhất và làm nét 2 lần: {updated_count}\n"
               f"- Số ảnh mới chưa tồn tại được trích xuất, phân loại và làm nét: {new_added_count}\n"
               f"- Tổng số ảnh đã xử lý: {updated_count + new_added_count}\n")
    print(summary)
    report_lines.append(summary)

    with open(OUTPUT_REPORT, 'w', encoding='utf-8') as f:
        f.write("\n".join(report_lines))
    print(f"-> Đã ghi báo cáo chi tiết vào {OUTPUT_REPORT}")

if __name__ == '__main__':
    main()
