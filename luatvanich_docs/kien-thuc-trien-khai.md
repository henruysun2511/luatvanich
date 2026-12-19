# Kiến thức triển khai website Luật Vạn Ích

Tài liệu này giải thích các khái niệm đang được sử dụng trong dự án. Để xem **trạng thái thực tế, lệnh đã chạy và những việc chưa hoàn tất**, xem [Nhật ký triển khai VPS](nhat-ky-trien-khai-vps.md).

## 1. Deploy là gì?

Deploy là đưa một phiên bản ứng dụng lên môi trường có thể chạy và phục vụ người dùng. Với dự án này, việc đó gồm chuẩn bị frontend, backend, database, cấu hình Nginx, HTTPS và vận hành các dịch vụ trên VPS.

Ba môi trường thường gặp:

| Môi trường | Dùng để làm gì? | Ví dụ |
|---|---|---|
| Local | Lập trình và thử nghiệm trên máy cá nhân | Docker Desktop trên Windows |
| Staging | Kiểm thử trước khi công bố | Bản thử với dữ liệu và cấu hình riêng |
| Production | Phục vụ người dùng thật | Website chính thức với tên miền riêng |

Database ở các môi trường là các bản độc lập, trừ khi chủ động cấu hình dùng chung. Ở thời điểm viết, VPS đã mở công khai qua IP nhưng vẫn dùng bản sao dữ liệu thử; điều đó không tự biến dữ liệu này thành bản cập nhật mới nhất từ Neon.

## 2. Người dùng truy cập website như thế nào?

```text
Trình duyệt
    │  HTTPS
    ▼
Nginx trên VPS
    ├── /          → Next.js: giao diện, render trang
    └── /api/      → NestJS: xử lý nghiệp vụ
                         ├── PostgreSQL: dữ liệu
                         └── Cloudinary: tệp ảnh
```

Ví dụ: khi mở trang tin tức, frontend yêu cầu backend lấy bài viết. Backend truy vấn PostgreSQL và trả về nội dung cùng URL ảnh. Trình duyệt hoặc bộ tối ưu ảnh Next.js tải ảnh từ URL đó. Cloudinary là dịch vụ bên ngoài VPS; cơ sở dữ liệu lưu thông tin tham chiếu tới ảnh.

## 3. VPS, IP, tên miền và DNS

**VPS** là một máy chủ ảo có hệ điều hành, CPU, RAM và ổ đĩa riêng theo gói thuê. Dự án hiện dùng VPS Ubuntu và chạy các service bằng Docker.

**IP công khai** là địa chỉ máy chủ trên Internet. Hiện website thử tại `https://103.109.187.180`. **Tên miền** là tên dễ nhớ, ví dụ tên miền dự kiến `vanichlawhanoi.vn`. **DNS** cung cấp bản ghi ánh xạ tên miền tới IP: bản ghi `A` thường dùng cho IPv4.

Khi mua tên miền, cần tạo bản ghi DNS theo hướng dẫn nhà cung cấp, đợi cập nhật, rồi cấp chứng chỉ và cấu hình Nginx cho tên miền đó. Một chứng chỉ cấp cho IP không tự chứng nhận tên miền mới.

## 4. HTTP, HTTPS và chứng chỉ

HTTP là giao thức trao đổi giữa trình duyệt và server. HTTPS thêm TLS để mã hóa kết nối và cho trình duyệt kiểm tra danh tính máy chủ qua chứng chỉ.

VPS hiện dùng chứng chỉ Let's Encrypt cấp trực tiếp cho IP. Chứng chỉ IP của Let's Encrypt là loại ngắn hạn, khoảng 160 giờ; vì vậy phải duy trì gia hạn tự động và theo dõi lỗi. Timer hiện kiểm tra hai lần mỗi ngày. Đã thử gia hạn mô phỏng thành công, nhưng chưa có thông báo email khi gia hạn lỗi. Xem [Let's Encrypt: chứng chỉ IP](https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability/) và [hướng dẫn Certbot](https://letsencrypt.org/2026/03/11/shorter-certs-certbot.html).

HTTPS bảo vệ dữ liệu trên đường truyền. Việc dùng HTTPS không thay thế phân quyền, mật khẩu mạnh, cập nhật dependency hay backup.

## 5. SSH và cách truy cập VPS

SSH là kết nối quản trị có mã hóa tới VPS. Cặp SSH key gồm:

- **Private key** giữ trên máy quản trị; không gửi vào chat hay commit lên Git.
- **Public key** được thêm vào `authorized_keys` trên VPS để cho phép key tương ứng đăng nhập.
- **Host key fingerprint** giúp xác nhận máy chủ SSH bạn đang kết nối là máy đã kiểm tra, không phải máy khác.

Khóa hiện dùng không có passphrase, nên ai đọc được file khóa trên máy Windows có thể sử dụng nó để đăng nhập với quyền tương ứng. Cần bảo vệ tài khoản máy tính và file key. Khi muốn thay đổi chính sách SSH, giữ console VinaHost làm đường dự phòng và kiểm tra đăng nhập thay thế trước.

SSH tunnel chuyển một cổng trên máy cá nhân qua kết nối SSH tới VPS. Nó đã được dùng cho bản thử nội bộ ở `localhost:18080` trước khi bật HTTPS công khai.

## 6. Docker: image, container, Dockerfile và Compose

- **Image** là gói để tạo container, gồm ứng dụng và các thành phần cần chạy. Tag hoặc digest giúp nhận diện phiên bản image.
- **Container** là một instance đang chạy từ image. Có thể tạo lại container mà vẫn giữ dữ liệu nếu dữ liệu được lưu bên ngoài container.
- **Dockerfile** mô tả cách build image. Hai Dockerfile của dự án dùng Node.js 22.
- **Docker Compose** mô tả nhiều service, mạng, volume và biến môi trường để chạy cùng nhau.

Trong dự án, `docker-compose.yml` mô tả các service cơ bản; `docker-compose.ip-https.yml` bổ sung cấu hình công khai HTTPS cho IP hiện tại. Trên VPS cần dùng cả hai file khi vận hành cấu hình HTTPS này. Compose ghép cấu hình theo thứ tự các file được truyền vào.

Lệnh `docker compose up -d --no-build` chạy với image đã có; `--build` yêu cầu mã nguồn, Dockerfile và tài nguyên để build. VPS hiện chỉ có cấu hình chạy và image được chuyển từ máy local, không có đủ mã nguồn để giả định `--build` sẽ hoạt động.

## 7. Port, mạng Docker và localhost

**Port** định danh cổng dịch vụ. Một số cổng trong dự án:

| Thành phần | Cổng bên trong | Cách truy cập hiện tại |
|---|---:|---|
| Nginx HTTP/HTTPS | 80 / 443 | Được publish công khai trên VPS |
| Frontend Next.js | 3000 | Nội bộ Docker; Nginx chuyển tiếp |
| Backend NestJS | 4000 | Nội bộ Docker; Nginx chuyển tiếp |
| PostgreSQL | 5432 | Nội bộ Docker; host bind `127.0.0.1:5433` |

`localhost` hay `127.0.0.1` luôn chỉ **máy hoặc container hiện tại**. `localhost` trong trình duyệt của khách là máy của khách; `localhost` trong container frontend là chính container frontend. Các container trong cùng mạng Compose có thể kết nối theo tên service, ví dụ backend dùng host `postgres` và frontend server dùng `api:4000`.

Port publish `127.0.0.1:5433:5432` chỉ bind vào loopback host, trong khi `443:443` mở trên các địa chỉ host theo cấu hình Docker. Khi cấu hình firewall phải xem cả cách Docker publish cổng; không giả định rule ứng dụng đơn lẻ đã chặn mọi luồng.

## 8. Nginx và reverse proxy

Reverse proxy nhận request từ bên ngoài rồi chuyển tới service phù hợp. Nginx của dự án:

- Chuyển `/api/` tới backend và các đường dẫn khác tới frontend.
- Chuyển HTTP sang HTTPS; riêng đường dẫn ACME trên cổng 80 dùng để xác thực cấp/gia hạn chứng chỉ.
- Cung cấp HTTPS và giữ private key chứng chỉ ở VPS.

File `nginx/default.conf` phục vụ local; `nginx/https-ip.conf` dùng IP công khai hiện tại. Các header như `Host` và `X-Forwarded-Proto` truyền thêm thông tin request. Thiết lập tin cậy proxy ở backend phải phù hợp với sơ đồ proxy thực tế; không mặc định tin mọi client Internet.

## 9. Biến môi trường, secret và Next.js

File `.env` giúp cấu hình từng môi trường, ví dụ mật khẩu database, JWT, URL frontend và CORS. `.env.example` là mẫu để người khác biết cần những tên biến nào; không chứa secret thật.

Trong Compose hiện tại, các giá trị được khai báo qua `environment` có thể ghi đè giá trị cùng tên trong `env_file`. Vì vậy cần xem cấu hình Compose trước khi kết luận một biến backend đang được lấy từ file nào. Không in toàn bộ cấu hình hoặc file `.env` vào log công khai vì có thể lộ secret. [Thứ tự ưu tiên biến môi trường trong Docker Compose](https://docs.docker.com/compose/how-tos/environment-variables/envvars-precedence/).

Với Next.js, các biến `NEXT_PUBLIC_*` được đưa vào mã trình duyệt trong quá trình build. Chúng không phải nơi lưu secret. Dự án build `NEXT_PUBLIC_API_URL=/api/v1`, giúp trình duyệt gọi API cùng origin; khi render phía server, `API_INTERNAL_URL` cho phép frontend gọi trực tiếp service API trong mạng Docker. Nếu thay `NEXT_PUBLIC_API_URL`, cần build lại frontend. [Tài liệu Next.js về biến môi trường](https://nextjs.org/docs/app/guides/environment-variables).

## 10. Vì sao ảnh từng không hiển thị?

Next.js có endpoint `/_next/image` để lấy và tối ưu ảnh. Danh sách nguồn ảnh được phép nằm trong `next.config.ts`. Image frontend đầu tiên build được ứng dụng nhưng thiếu file này ở runtime; Next.js trả HTTP 400 với URL ảnh từ bên ngoài.

Dockerfile đã được sửa để chép file cấu hình vào image chạy. VPS ban đầu dùng image vá `luatvanich-web:configfix`, sau đó đã chuyển sang image GHCR của commit `e37ab27` có chứa bản sửa. Sau khi sửa, ba ảnh bìa bài viết hiện có và một ảnh Cloudinary mẫu đã trả HTTP 200 qua endpoint tối ưu ảnh. Ba URL ảnh bìa của dữ liệu VPS tại thời điểm kiểm tra trỏ tới Unsplash; muốn dùng ảnh Cloudinary cho các bài đó cần cập nhật dữ liệu bài viết tương ứng.

## 11. Database, migration, volume và backup

**PostgreSQL** lưu dữ liệu như bài viết, tài khoản và URL ảnh. **Migration** là bước thay đổi schema có kiểm soát giữa các phiên bản ứng dụng. Công cụ production của dự án chạy migration JavaScript đã build từ image backend, theo yêu cầu thủ công; CI/CD không tự chạy migration.

Database VPS có các bảng nghiệp vụ nhưng bảng lịch sử migration rỗng. Không thể kết luận các migration cũ đã chạy chỉ từ việc bảng tồn tại: một số migration sửa dữ liệu hoặc xóa bảng. Công cụ sẽ chặn chạy trong trường hợp này; cần đối chiếu schema và dữ liệu, thống nhất baseline, backup và thử trên bản sao trước. Việc chạy migration hoặc fake/baseline trên VPS **chưa được thực hiện**.

**Volume** `luatvanich_pgdata` giữ dữ liệu PostgreSQL ngoài vòng đời container; tạo lại container không đồng nghĩa xóa volume. Volume không phải backup độc lập: nếu VPS hoặc ổ đĩa mất, volume trên cùng VPS cũng có thể mất. [Tài liệu Docker về volume](https://docs.docker.com/engine/storage/volumes/).

Service `postgres_backup` tạo bản sao theo lịch trên VPS. Trước khi vận hành chính thức cần lưu thêm backup ngoài VPS và định kỳ thử khôi phục. Backup database chứa dữ liệu nhạy cảm; ảnh Cloudinary là tài nguyên riêng và cần chính sách lưu giữ phù hợp. Không dùng `docker compose down -v` nếu chưa chắc muốn xóa các volume liên quan.

Neon, PostgreSQL local và PostgreSQL VPS hiện là các bản riêng. Khi chuyển chính thức phải chọn nguồn dữ liệu đúng, dừng ghi trong lúc chốt bản sao, khôi phục và đối chiếu; không tự động ghi đè dữ liệu đang dùng.

## 12. CI, CD và GHCR

**CI — Continuous Integration** tự động kiểm tra thay đổi: cài dependency, chạy test, kiểm tra kiểu và build. **CD — Continuous Delivery/Deployment** chuẩn bị hoặc đưa phiên bản đã kiểm tra lên môi trường chạy; cách kích hoạt và bước kiểm tra tùy hệ thống.

Workflow của dự án sau CI sẽ build hai Docker image. Với push lên `main`, workflow publish image lên GitHub Container Registry (GHCR) với tag là commit SHA; pull request chỉ build. Job deploy dùng SSH key giới hạn để VPS tải đúng cặp image, kiểm tra website/API và thử khôi phục image trước đó nếu có lỗi. Lần deploy tự động của commit `e37ab27` đã thành công; kiểm tra tab Actions để xác nhận kết quả của các lần chạy sau.

Khi triển khai bằng GHCR, chọn cặp image backend/frontend từ cùng commit đã build thành công. Tag theo commit giúp biết VPS đang chạy phiên bản nào và chọn phiên bản cũ để rollback. Rollback image không tự đảo ngược migration database; thay đổi schema cần kế hoạch riêng. Pipeline không tự đồng bộ Compose hoặc Nginx; các thay đổi hạ tầng cần được đưa lên VPS riêng. Token đọc GHCR của workflow được truyền qua SSH và chỉ dùng tạm trong lúc kéo image.

## 13. Vận hành VPS 2 GB RAM

RAM của VPS được chia cho hệ điều hành, Docker, PostgreSQL, frontend, backend và các tác vụ khác. Số đo khi máy nhàn rỗi chỉ là một thời điểm; nhiều request đồng thời, backup, tối ưu ảnh và build có thể dùng thêm tài nguyên.

Để theo dõi trên VPS:

```bash
free -h
df -h /
docker stats --no-stream
docker ps
systemctl list-timers luatvanich-cert-renew.timer
```

Build image trên GitHub Actions rồi tải image về VPS giúp tránh chạy bước build ứng dụng trên VPS; pipeline và quyền GHCR đã hoạt động ở lần deploy `e37ab27`. Cần theo dõi bộ nhớ, dung lượng, log, backup và chứng chỉ; thêm swap có thể hỗ trợ khi thiếu RAM tạm thời nhưng không thay thế RAM thật.

Timer `luatvanich-monitor.timer` hiện kiểm tra định kỳ và ghi journal. Bộ kiểm tra dùng `MemAvailable` thay vì chỉ `MemFree`, vì bộ nhớ dùng làm cache có thể được giải phóng khi cần; đồng thời kiểm tra ổ đĩa, tuổi file backup, container, HTTPS và chứng chỉ. Ghi log không đồng nghĩa đã có thông báo: hiện chưa cấu hình Telegram/email hoặc giám sát bên ngoài, và việc kiểm tra tuổi file không chứng minh backup khôi phục được.

## 14. Thuật ngữ thường gặp

| Thuật ngữ | Ý nghĩa trong dự án |
|---|---|
| Origin | Tổ hợp giao thức, host và port; ví dụ `https://103.109.187.180` |
| CORS | Quy tắc trình duyệt kiểm soát truy cập giữa các origin; backend phải cấu hình origin phù hợp |
| Healthcheck | Kiểm tra trạng thái theo điều kiện được cấu hình; không thay thế kiểm thử nghiệp vụ |
| Registry | Nơi lưu Docker image, ví dụ GHCR |
| Rollback | Quay lại phiên bản trước khi phiên bản mới có lỗi |
| ACME | Giao thức tự động xác thực và cấp/gia hạn chứng chỉ TLS |
| Snapshot/dump | Bản sao dữ liệu tại một thời điểm, có thể cũ so với nguồn hiện tại |
