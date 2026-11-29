import os
import shutil
import cv2
from PIL import Image

NEW_DIR = "new image"
PUBLIC_DIR = "luatvanich_fe/public/images"

# Exact verified mappings from new image to canonical public assets
MAPPINGS = {
    # 1. Awards (Bằng khen)
    "2aOboRFhE9qObuTUbjI8vUrIHEm19kZ95osQF3R2.jpg": "awards/bang-khen-bo-tu-phap-trung-quoc.jpeg",
    "2aOboRFhDYbQ7IMe0yNwlfvvmE0BzBZaZWuA9F7w.jpg": "awards/bang-khen-dang-bo-quang-tay.jpeg",
    "2aOboRFhDYqAmEPBH31mAPUmbvIW0qkUCw5tCbUu.jpg": "awards/bang-khen-doan-luat-su-quang-tay.jpeg",
    "2aOboRFhE9n3q4RGp4zuAqgvWq87MJGso7cxV0gS.jpg": "awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg",
    "2aOboRFoMBiEgh7Go8LgMu2kNRmAZdL2b7brkBou.jpg": "awards/bang-khen-uy-ban-van-minh-trung-uong.jpeg",
    "2aOboRFhDYiTzBqscLiKiLjjT6lOk73tyRyCCCbw.jpg": "awards/chung-nhan-dang-vien-xuat-sac.jpeg",
    "2aOboRFhE9imgVnwxRj5A6iCJlDBBYEMcNFlxp56.jpg": "awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg",

    # 2. Lawyers (Luật sư)
    "1WUpukwt1tcfj3yCkGVhJntK1Qs3PaVuSjEe5gDJxMEZDb1oAJyGMGvrSFXXCt8ziUA.jpg": "lawyers/luat-su-lang-than-portrait.jpeg",
    "1WUpukwt1srEsIyKJ9ognMkUQZsTuBTZs1APLqSK4seYajyxBwJDFOk0Lg0Iya5gHpO.jpg": "lawyers/luat-su-lieu-ai-portrait.jpeg",
    "1WUpukwt1uxbuoyiTqrxp8zJiYARD6bkhPZGtqXU1Cyv6uGszEt0wvdi6waB8WP799v.jpg": "lawyers/luat-su-tuong-nu-trinh-portrait.jpeg",
    "1WUpukwt1u64i2qF97krR1sgVrxTQNIM3KJrj0IvDVL4F8GUElOSz9nZ54xaL3fjaho.jpg": "lawyers/luat-su-dam-khai-dat-portrait.jpeg",

    # 3. Licenses (Giấy phép)
    "1WUpukwt1qr13W5xS3Dx89yaOAoMkPvxFpsBX8aPEZHJcauKcfeO10Ip885nYbhhrF2.jpg": "licenses/giay-phep-bo-tu-phap-chinh-thuc-1.jpeg",
    "2aOboRFhE9r8pWMhAftlxtxP1DxwklfwVIM40V04.jpg": "licenses/giay-phep-hanh-nghe-lang-than-2.png",

    # 4. Office (Văn phòng)
    "1WUpukwt1rNg7DKpWZqGnX3l9gp0UeM1eE1HwKpp2ADVPiyuYPWXkX7TkPuvIeXcCx7.jpg": "office/khu-vuc-tiep-khach-van-ich.jpeg",
    "1WUpukwt1eVKxOvqDLacqBjfM8oXv5ExsL6mtiagZ3RV5LMaZ9ZSCIYmI7kToVu3ofd.jpg": "office/doi-ngu-luat-su-tong-so.jpeg",

    # 5. Projects (Dự án tiêu biểu)
    "1WUpukwt1rF7qRwcVR57DTB98kZZT8amet7Ur8ZvHRugN5gNjT0MNdIANBPUwh0PqXC.jpg": "projects/hop-dong-du-an-tien-tien-lop-xe-1.png",
    "1WUpukwt1fTfVsFoD1HMe9KK2MD6OXmUN1qm0i73GGjaT65w4phiLl8ciOiJPkAZk4k.jpg": "projects/hop-dong-zmx-trading-viet-nam.png",
}

# Duplicate files in public/images/ created during raw extraction that duplicate the canonical files
DUPLICATE_FILES_TO_REMOVE = [
    # Duplicate awards (redundant raw catalogue_p... files)
    "awards/catalogue_p2_xref92_1100x718.jpeg",
    "awards/catalogue_p2_xref95_1076x790.jpeg",
    "awards/catalogue_p2_xref96_1100x744.jpeg",
    "awards/catalogue_p2_xref97_1100x763.jpeg",
    "awards/catalogue_p2_xref98_2340x1654.jpeg",
    "awards/catalogue_p3_xref93_1100x731.jpeg",
    "awards/catalogue_p3_xref94_1100x731.jpeg",
    "awards/catalogue_p2_xref85_625x818.png",
    "awards/catalogue_p2_xref375_75x75.png",
    "awards/catalogue_p3_xref373_75x75.png",

    # Duplicate lawyers
    "lawyers/catalogue_p4_xref86_321x349.jpeg",
    "lawyers/catalogue_p4_xref90_163x225.jpeg",
    "lawyers/catalogue_p4_xref149_159x225.png",
    "lawyers/catalogue_p4_xref181_600x600.jpeg",
    "lawyers/catalogue_p4_xref182_300x300.jpeg",
    "lawyers/catalogue_p4_xref189_300x300.jpeg",
    "lawyers/catalogue_p4_xref190_300x300.jpeg",
    "lawyers/catalogue_p4_xref191_300x300.jpeg",
    "lawyers/catalogue_p5_xref91_300x486.jpeg",

    # Duplicate licenses
    "licenses/catalogue_p1_xref6_334x70.png",
    "licenses/catalogue_p4_xref150_955x1350.png",
    "licenses/catalogue_p5_xref77_689x675.jpeg",
    "licenses/catalogue_p5_xref78_144x141.jpeg",
    "licenses/catalogue_p5_xref79_713x698.jpeg",
    "licenses/catalogue_p5_xref164_150x243.png",
    "licenses/catalogue_p8_xref169_1024x1536.png",
    "licenses/catalogue_p8_xref175_774x222.png",

    # Duplicate office
    "office/catalogue_p7_xref51_1500x844.jpeg",

    # Duplicate projects
    "projects/catalogue_p6_xref68_771x288.jpeg",
    "projects/catalogue_p6_xref69_1946x727.jpeg",
    "projects/catalogue_p6_xref70_1938x724.jpeg",
    "projects/catalogue_p6_xref71_771x288.jpeg",
]

def copy_and_convert(src_path, dst_path):
    """Save the source master image into destination with optimal quality/format."""
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    ext = os.path.splitext(dst_path)[1].lower()
    
    im = Image.open(src_path)
    if ext in ['.jpg', '.jpeg']:
        if im.mode in ('RGBA', 'P'):
            im = im.convert('RGB')
        im.save(dst_path, 'JPEG', quality=95, optimize=True)
    elif ext == '.png':
        im.save(dst_path, 'PNG', optimize=True)
    else:
        shutil.copy2(src_path, dst_path)

def main():
    print("=== TIẾN HÀNH CẬP NHẬT ẢNH TỪ NEW IMAGE VÀ DỌN DẸP ẢNH TRÙNG LẶP ===")
    
    # 1. Update matching images from new image
    updated_files = []
    for src_name, dst_rel in MAPPINGS.items():
        src_path = os.path.join(NEW_DIR, src_name)
        dst_path = os.path.join(PUBLIC_DIR, dst_rel)
        if os.path.exists(src_path):
            src_im = Image.open(src_path)
            old_size = Image.open(dst_path).size if os.path.exists(dst_path) else "MỚI"
            copy_and_convert(src_path, dst_path)
            updated_files.append((dst_rel, old_size, src_im.size))
            print(f"[ĐÃ CẬP NHẬT TỪ NEW IMAGE] {dst_rel}: {old_size} -> {src_im.size}")
        else:
            print(f"[CẢNH BÁO] Không tìm thấy file nguồn: {src_path}")

    # 2. Cleanup duplicate images in public/images
    removed_count = 0
    for dup_rel in DUPLICATE_FILES_TO_REMOVE:
        dup_path = os.path.join(PUBLIC_DIR, dup_rel)
        if os.path.exists(dup_path):
            os.remove(dup_path)
            removed_count += 1
            print(f"[ĐÃ DỌN DẸP TRÙNG LẶP] Xóa: {dup_rel}")

    print("\n" + "="*70)
    print("TỔNG KẾT:")
    print(f"- Đã cập nhật thành công {len(updated_files)} ảnh từ thư mục new image với chất lượng gốc cao nhất.")
    print(f"- Đã dọn dẹp và xóa bỏ {removed_count} ảnh trùng lặp trong public/images/.")
    print("="*70)

if __name__ == '__main__':
    main()
