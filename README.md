# Luật Vạn Ích — Website Doanh Nghiệp & Nền Tảng Kéo Thả Song Ngữ (Việt - Trung)

Website chính thức và hệ thống quản trị nội dung của Hãng luật Vạn Ích (Luật sư Doanh nghiệp, Đầu tư FDI & Tranh chấp Quốc tế).

---

## 📁 Cấu trúc Dự án

```
luatvanich/
├── luatvanich_docs/     # Toàn bộ tài liệu đặc tả yêu cầu, API, DB & giao diện
├── luatvanich_fe/       # Frontend Website & Page Builder (Next.js 15 + Tailwind CSS)
├── luatvanich_be/       # Backend REST API (NestJS + TypeORM + PostgreSQL)
└── docker-compose.yml   # Khởi chạy Nginx, PostgreSQL, backend, frontend; ảnh lưu trên Cloudinary
```

---

## 🐳 Khởi chạy Bằng Docker (Khuyến nghị cho Triển khai / Production)

Tạo `.env` ở thư mục gốc từ `.env.example`, đặt `DB_PASS` và `JWT_SECRET`. Tạo `luatvanich_be/.env` từ mẫu trong thư mục backend và điền thông tin Cloudinary. Sau đó khởi chạy hệ thống:

```bash
docker compose up -d --build
```

### Các cổng dịch vụ Docker:
| Dịch vụ | Container | Cổng Host | Vai trò |
|---|---|---|---|
| **Nginx** | `luatvanich_nginx` | `8080` | Website (`http://localhost:8080`) và API (`/api/v1`) |
| **Frontend Web** | `luatvanich_web` | Nội bộ | Giao diện công khai & Admin CMS |
| **Backend API** | `luatvanich_api` | Nội bộ | REST API |
| **PostgreSQL** | `luatvanich_postgres` | `5433` | Cơ sở dữ liệu chính |

PostgreSQL lưu dữ liệu trong volume `luatvanich_pgdata`. Không dùng `docker compose down -v` nếu muốn giữ dữ liệu.

Nginx hiện chỉ mở HTTP trên máy local. Trên VPS, đặt `HTTP_BIND_ADDRESS=0.0.0.0` và `HTTP_PORT=80`, cấu hình tên miền và HTTPS trước khi đưa vào sử dụng chính thức; cập nhật `FRONTEND_URL` và `CORS_ORIGINS` theo tên miền HTTPS. API trong trình duyệt dùng đường dẫn cùng origin `/api/v1`.
Swagger tại `/api/docs` chỉ được bật khi backend chạy ở chế độ development hoặc staging.

VPS hiện có cấu hình HTTPS thử nghiệm cho IP trong `docker-compose.ip-https.yml`; xem [nhật ký triển khai](luatvanich_docs/nhat-ky-trien-khai-vps.md) trước khi thay đổi hoặc khởi động lại các service. Cấu hình này dùng chứng chỉ ngắn hạn và phải duy trì gia hạn tự động.

### Build image bằng GitHub Actions

CI kiểm tra và build Docker image cho mỗi lần push hoặc tạo pull request. Khi push lên `main` và các bước kiểm tra thành công, workflow xuất bản hai image lên GitHub Container Registry với tag là SHA đầy đủ của commit: `ghcr.io/<owner>/<repo>-api:<sha>` và `ghcr.io/<owner>/<repo>-web:<sha>`. Pull request chỉ build, không xuất bản image. Image frontend được build với API cùng origin `/api/v1`.

Khi có VPS, cấu hình `API_IMAGE` và `WEB_IMAGE` trong `.env` cùng trỏ đến một commit đã build thành công, đăng nhập GHCR nếu package là private, rồi dùng `docker compose pull api web` và `docker compose up -d --no-build`. Phần HTTPS và tự động deploy vẫn cần cấu hình khi có VPS và tên miền.

### Sao lưu PostgreSQL

Service `postgres_backup` sao lưu mỗi ngày theo múi giờ `Asia/Ho_Chi_Minh` vào `backups/postgres/`. Cấu hình hiện tại giữ 7 bản theo ngày, 4 bản theo tuần và 6 bản theo tháng. Dữ liệu sao lưu có thể chứa thông tin khách hàng, nên cần bảo vệ quyền truy cập và sao chép định kỳ sang nơi lưu trữ riêng ngoài máy chủ.

```bash
docker compose up -d postgres_backup
docker compose exec -T postgres_backup /backup.sh  # Tạo bản sao ngay
docker compose logs --tail=50 postgres_backup       # Kiểm tra lịch sử chạy
```

Sau khi tạo bản sao, kiểm tra file trong `backups/postgres/last/`. Thường xuyên thử khôi phục vào một database kiểm thử riêng; sao lưu trên cùng VPS không bảo vệ được dữ liệu nếu VPS hoặc ổ đĩa bị mất. Chỉ cấu hình lưu tự động ra ngoài VPS sau khi đã chọn dịch vụ lưu trữ phù hợp.

---

## 🚀 Khởi chạy Thủ công (Môi trường Lập trình Local)

### 1. Khởi chạy PostgreSQL qua Docker
Nếu lập trình trên máy tính và chạy code trực tiếp bằng `npm run dev`:
```bash
docker compose up -d postgres
```

### 2. Backend API (`luatvanich_be`)
- **Công nghệ**: NestJS 10, TypeORM, PostgreSQL, Cloudinary, Swagger, JWT Auth, Winston
- **Cổng**: `4000`

```bash
cd luatvanich_be
cp .env.example .env
npm install
npm run seed             # Khởi tạo roles và tài khoản admin mặc định
npm run dev
```

> **Tài khoản quản trị mặc định (sau khi seed)**:
> - Email: `admin@luatvanich.vn`
> - Mật khẩu: `Admin@2026!`

### 3. Frontend Website (`luatvanich_fe`)
- **Công nghệ**: Next.js 15 (App Router), React 18, Tailwind CSS, TanStack Query v5, `@measured/puck`
- **Cổng**: `3000`

```bash
cd luatvanich_fe
cp .env.example .env
npm install
npm run dev
```

---

## 📚 Tài liệu tham khảo (`luatvanich_docs`)

- [danh-sach-chuc-nang-website.md](luatvanich_docs/danh-sach-chuc-nang-website.md): Phân loại tính năng MVP & P2
- [danh-sach-module-va-api.md](luatvanich_docs/danh-sach-module-va-api.md): Danh mục 33 module và chi tiết API
- [mo-ta-giao-dien.md](luatvanich_docs/mo-ta-giao-dien.md): Thiết kế giao diện, phối màu Navy P1 / Đỏ đô P2
- [thiet-ke-co-so-du-lieu.md](luatvanich_docs/thiet-ke-co-so-du-lieu.md): Lược đồ 80 bảng chuẩn hóa 3NF và song ngữ
- [trien-khai-ha-tang.md](luatvanich_docs/trien-khai-ha-tang.md): Kiến trúc hạ tầng Docker & Cloud
