# Nhật ký triển khai VPS — Luật Vạn Ích

Tài liệu ghi lại các thao tác đến ngày 21/12/2026 và hướng dẫn vận hành lại. Mật khẩu, JWT, Cloudinary secret và nội dung khóa SSH riêng không được ghi trong tài liệu này.

## 1. Trạng thái hiện tại

- VPS VinaHost: Ubuntu 24.04 LTS, khoảng 2 GB RAM, 40 GB ổ đĩa, tài khoản quản trị `root`.
- IP đã kiểm tra trong console VPS và dùng để kết nối: `103.109.187.180`, cổng SSH `22`. IP `103.9.78.168` được cung cấp ban đầu không kết nối được; cần xác nhận lại thông tin IP trên trang nhà cung cấp nếu có thay đổi.
- Tên miền `vanichlawhanoi.vn` đã trỏ về VPS và được cấp chứng chỉ HTTPS cùng `www.vanichlawhanoi.vn`. Website sử dụng `https://vanichlawhanoi.vn`; `www` chuyển hướng về tên miền chính. IP cũ vẫn có HTTPS riêng trong giai đoạn chuyển đổi.
- Thư mục chạy thử trên VPS: `/opt/luatvanich`. Website có thể truy cập công khai, nhưng vẫn dùng dữ liệu thử và chưa hoàn tất các kiểm tra trước khi vận hành chính thức.
- PostgreSQL trên VPS chứa bản sao database local, không tự đồng bộ với Neon. Bản sao này không phải bản cuối cùng để đưa vào hoạt động chính thức.
- CI/CD đã triển khai thành công frontend và backend từ commit `7342972` qua [GitHub Actions](https://github.com/henruysun2511/luatvanich/actions/runs/50734155555). Sau deploy, canonical, Open Graph và sitemap đã được kiểm tra với tên miền mới; xem GitHub Actions và container thực tế để xác định phiên bản đang chạy về sau.
- Cloudinary trên bản thử dùng cùng tài khoản hiện có. Thay hoặc xóa ảnh có thể ảnh hưởng tài nguyên đang được sử dụng. SMTP chưa được cấu hình cho VPS; chưa kiểm thử đầy đủ đăng nhập, upload ảnh và form.

## 2. Kiến trúc

```text
Internet → HTTPS vanichlawhanoi.vn:443 → Nginx
                                       ├── /api/ → NestJS :4000 → PostgreSQL :5432
                                       │                         → Cloudinary
                                       └── /     → Next.js :3000

Backup PostgreSQL → /opt/luatvanich/backups/postgres/ trên VPS
```

Các container cùng mạng Docker `luatvanich_net`; frontend và API không publish cổng ra host. PostgreSQL được bind vào `127.0.0.1:5433` trên host. Nginx công khai cổng 80 và 443; HTTP được chuyển sang HTTPS, riêng đường dẫn ACME phục vụ xác thực chứng chỉ.

## 3. SSH

### 3.1. Xác nhận VPS

Trong console VPS đã kiểm tra:

```bash
ip -br a
systemctl status ssh --no-pager
ss -lntp | grep ':22'
ssh-keygen -lf /etc/ssh/ssh_host_rsa_key.pub
```

Fingerprint host key được đối chiếu giữa console và kết nối SSH trước khi thêm vào `known_hosts`. Nếu host key thay đổi, phải đối chiếu lại qua console hoặc nhà cung cấp trước khi tin cậy key mới.

### 3.2. Key trên Windows

Đã tạo cặp key chuyên dụng trên máy làm việc:

```text
C:\Users\Admin\.ssh\luatvanich_vps_ed25519       # KHÓA RIÊNG — không chia sẻ
C:\Users\Admin\.ssh\luatvanich_vps_ed25519.pub   # khóa công khai
```

Khóa riêng hiện không có passphrase để phục vụ truy cập tự động; phải bảo vệ quyền truy cập trên máy Windows. Chỉ thêm khóa công khai vào `/root/.ssh/authorized_keys`. Quyền trên VPS đã được chỉnh:

```bash
install -d -m 700 /root/.ssh
# Thêm nội dung khóa công khai .pub vào /root/.ssh/authorized_keys.
chmod 700 /root/.ssh
chmod 600 /root/.ssh/authorized_keys
```

Để tạo key cho một máy làm việc mới, có thể chạy lệnh dưới đây trong PowerShell và làm theo lời nhắc. Không ghi đè key cũ đang sử dụng:

```powershell
ssh-keygen -t ed25519 -f "$env:USERPROFILE\.ssh\luatvanich_vps_ed25519" -C "luatvanich-vps"
```

Kết nối từ PowerShell:

```powershell
ssh -i "$env:USERPROFILE\.ssh\luatvanich_vps_ed25519" -o IdentitiesOnly=yes root@103.109.187.180
```

Giữ console VinaHost làm đường truy cập dự phòng khi chỉnh SSH hoặc firewall; không vô hiệu hóa đăng nhập hiện tại trước khi xác nhận phương án thay thế hoạt động.

### 3.3. Mở đường hầm kiểm thử

Chạy trên Windows và giữ cửa sổ PowerShell này mở:

```powershell
ssh -N -L 127.0.0.1:18080:127.0.0.1:8080 -i "$env:USERPROFILE\.ssh\luatvanich_vps_ed25519" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes root@103.109.187.180
```

Đường hầm từng được dùng cho bản kiểm thử nội bộ. Sau khi bật HTTPS công khai, không cần đường hầm để mở website. Cổng `18080` ở máy Windows phải còn trống nếu vẫn dùng đường hầm cho mục đích quản trị; HTTP qua cổng này có thể được Nginx chuyển hướng sang địa chỉ công khai.

## 4. Cài Docker trên VPS

Docker Engine và Compose plugin đã được cài từ kho APT chính thức của Docker, không dùng script cài nhanh. Quy trình Ubuntu 24.04:

```bash
apt-get update
apt-get install -y ca-certificates curl
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc

cat > /etc/apt/sources.list.d/docker.sources <<'EOF'
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: noble
Components: stable
Architectures: amd64
Signed-By: /etc/apt/keyrings/docker.asc
EOF

apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
systemctl enable --now docker
docker --version
docker compose version
```

Lệnh trên dành cho Ubuntu 24.04 `amd64`; kiểm tra lại hướng dẫn chính thức khi cài trên máy hoặc bản Ubuntu khác: [Docker Engine trên Ubuntu](https://docs.docker.com/engine/install/ubuntu/).

## 5. Docker Compose và cấu hình

Các file liên quan trong repository:

- `docker-compose.yml`: PostgreSQL 18, backup, API, web và Nginx.
- `nginx/default.conf`: chuyển `/api/` sang API và các đường dẫn còn lại sang web; cho phép request tối đa 12 MB.
- `docker-compose.ip-https.yml`, `nginx/https-ip.conf` và `nginx/https-domain.conf`: cấu hình HTTPS cho tên miền và IP cũ; phải dùng file override cùng file Compose cơ sở trên VPS.
- `deploy/renew-ip-certificate.sh` và các file systemd trong `deploy/`: kiểm tra gia hạn chứng chỉ và reload Nginx.
- `luatvanich_be/Dockerfile` và `luatvanich_fe/Dockerfile`: build và chạy bằng Node.js 22.
- `.env.example`: mẫu biến dùng bởi Compose; `luatvanich_be/.env.example`: mẫu cấu hình backend.

Trên VPS, `.env` ở gốc chứa cấu hình database, JWT, địa chỉ frontend, CORS và cổng Nginx. `luatvanich_be/.env` chứa thông tin Cloudinary. Các file thực tế chỉ cấp quyền `600`, không được commit hay chia sẻ. Compose đặt một số biến trong `environment` và các biến này ghi đè giá trị cùng tên từ `env_file`; đặc biệt cấu hình SMTP cần được đặt đúng nơi trước khi bật gửi email.

Lưu ý: `NEXT_PUBLIC_API_URL=/api/v1` được đưa vào frontend lúc build; `API_INTERNAL_URL=http://api:4000/api/v1` được dùng cho các yêu cầu phía server trong Docker. Khi đổi biến `NEXT_PUBLIC_*`, cần build lại image frontend.

### 5.1. Kiểm tra và chạy local

Từ gốc dự án, sau khi tạo các file `.env` và điền thông tin phù hợp:

```powershell
docker compose config --quiet
docker compose up -d --build
docker compose ps
```

Local dùng `http://localhost:8080`; PostgreSQL host dùng cổng `5433`. Mật khẩu PostgreSQL local đã được thay và đồng bộ trong hai file `.env` local. PostgreSQL khởi tạo user/password lần đầu khi volume rỗng; đổi biến môi trường sau đó không tự đổi mật khẩu trong volume đã tồn tại.

### 5.2. Chạy bản đã chuyển lên VPS

Trên VPS:

```bash
cd /opt/luatvanich
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml config --quiet
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml up -d --no-build
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml ps
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml logs --tail=50 api web nginx
```

Các image `luatvanich-api:latest` và `luatvanich-web:latest` của lần chạy thử được build trên máy local bằng Docker Compose, chuyển qua SSH bằng `docker image save` → gzip → `docker load` trên VPS. Bản này không được lấy từ GHCR. VPS hiện chỉ có các file cấu hình cần chạy và hai thư mục build context; không giả định toàn bộ mã nguồn hoặc Dockerfile đã được sao chép lên VPS. Do đó không dùng `--build` trên VPS theo cấu hình hiện tại.

Image frontend ban đầu thiếu `next.config.ts` ở runtime nên Next.js từ chối URL ảnh với HTTP 400. Đã sửa Dockerfile, tạo image vá `luatvanich-web:configfix` và sau đó deploy image GHCR của commit `e37ab27` có chứa bản sửa. Cả ba ảnh bìa bài viết hiện có và một ảnh Cloudinary mẫu qua `/_next/image` đều trả HTTP 200 sau khi sửa. Ba URL ảnh bìa đang có trong database VPS là URL Unsplash, không phải Cloudinary; dữ liệu VPS là bản sao tại thời điểm khôi phục.

Các thao tác đã dùng để chuẩn bị thư mục và chuyển file cấu hình từ PowerShell tại gốc repository (chỉ áp dụng khi đã xác nhận thư mục đích là môi trường cần triển khai):

```powershell
$key = "$env:USERPROFILE\.ssh\luatvanich_vps_ed25519"
ssh -i $key -o IdentitiesOnly=yes root@103.109.187.180 'install -d -m 700 /opt/luatvanich/nginx /opt/luatvanich/luatvanich_be /opt/luatvanich/luatvanich_fe /opt/luatvanich/backups'
scp -i $key -o IdentitiesOnly=yes docker-compose.yml root@103.109.187.180:/opt/luatvanich/docker-compose.yml
scp -i $key -o IdentitiesOnly=yes nginx/default.conf root@103.109.187.180:/opt/luatvanich/nginx/default.conf
scp -i $key -o IdentitiesOnly=yes backups/postgres/last/luatvanich-20261219-143351.sql.gz root@103.109.187.180:/opt/luatvanich/backups/staging-snapshot.sql.gz
```

Tên backup trên là file đã dùng trong lần thử, không phải tên cố định cho các lần sau. Các file `.env` VPS được tạo riêng, dùng mật khẩu database/JWT ngẫu nhiên và thông tin Cloudinary hiện có; secret không truyền qua tham số dòng lệnh hay ghi trong tài liệu này. Nếu VPS đã có cấu hình, không ghi đè khi chưa sao lưu và kiểm tra.

Lệnh truyền image đã dùng Python để chuyển luồng nhị phân an toàn từ Windows qua SSH (chạy trong PowerShell, sau khi build hai image local):

```powershell
@'
import gzip, os, shutil, subprocess

key = os.path.join(os.environ['USERPROFILE'], '.ssh', 'luatvanich_vps_ed25519')
save = subprocess.Popen(
    ['docker', 'image', 'save', 'luatvanich-api:latest', 'luatvanich-web:latest'],
    stdout=subprocess.PIPE,
)
remote = subprocess.Popen(
    ['ssh', '-i', key, '-o', 'IdentitiesOnly=yes', '-o', 'BatchMode=yes',
     'root@103.109.187.180', 'gzip -dc | docker load'],
    stdin=subprocess.PIPE,
)
with gzip.GzipFile(fileobj=remote.stdin, mode='wb', compresslevel=3) as stream:
    shutil.copyfileobj(save.stdout, stream, 1024 * 1024)
remote.stdin.close()
save_status, remote_status = save.wait(), remote.wait()
if save_status or remote_status:
    raise SystemExit('Image transfer failed')
print('Images transferred successfully.')
'@ | python -
```

Trên VPS, PostgreSQL được khởi động trước khi khôi phục, sau đó các service được khởi động bằng image đã nạp:

```bash
cd /opt/luatvanich
docker compose up -d postgres
# Chờ PostgreSQL sẵn sàng, rồi khôi phục bản sao theo mục 7.1 vào database rỗng.
docker compose up -d --no-build nginx postgres_backup
```

## 6. Nginx và kiểm thử

Kiểm tra cú pháp Nginx trong container đã chạy:

```bash
docker exec luatvanich_nginx nginx -t
```

Trên VPS, kiểm tra đường đi nội bộ:

```bash
curl -s -o /dev/null -w 'home=%{http_code}\n' http://127.0.0.1:8080/vi
curl -s -o /dev/null -w 'api=%{http_code}\n' http://127.0.0.1:8080/api/v1/seo/public
curl -s -o /dev/null -w 'admin=%{http_code}\n' http://127.0.0.1:8080/admin/login
```

Các lệnh trên từng được dùng trước khi bật HTTPS; sau khi bật HTTPS, Nginx chuyển hướng sang URL công khai. Kiểm tra lại từ máy bên ngoài:

```bash
curl -I https://103.109.187.180/vi
curl -I https://103.109.187.180/api/v1/seo/public
```

Trang và API đã trả HTTP 200, kiểm tra TLS thành công và HTTP chuyển hướng 301 sang HTTPS. Đây chỉ là kiểm tra truy cập, chưa chứng minh các luồng đăng nhập và lưu dữ liệu hoạt động đầy đủ. Swagger `/api/docs` bị tắt khi backend chạy `NODE_ENV=production`.

### Chứng chỉ tên miền, IP và gia hạn

DNS tại thời điểm chuyển đổi: bản ghi A của `@` và `www` trỏ tới `103.109.187.180`. Một số bộ nhớ đệm DNS còn trả IP cũ `125.212.217.204`, vì vậy cần kiểm tra lại từ các mạng khác nhau sau khi DNS lan truyền. Nginx chuyển `www` về tên miền chính và chuyển HTTP sang HTTPS.

Let's Encrypt đã cấp chứng chỉ cho IP và chứng chỉ riêng cho `vanichlawhanoi.vn` cùng `www.vanichlawhanoi.vn` bằng Certbot `v5.9.0`, xác thực HTTP-01 qua webroot. Chứng chỉ tên miền được cấp ngày 21/12/2026 có hạn đến 21/03/2027; chứng chỉ IP có hiệu lực khoảng 6 ngày. Timer `luatvanich-cert-renew.timer` kiểm tra hai lần mỗi ngày, chạy `deploy/renew-ip-certificate.sh` cho cả hai chứng chỉ và reload Nginx. Đã thử gia hạn mô phỏng chứng chỉ tên miền và chạy service gia hạn thành công. Tài khoản ACME được đăng ký không có email nên chưa có thông báo hết hạn; cần bổ sung giám sát và cảnh báo.

Khi chuyển tên miền, cấu hình VPS đã được cập nhật để `FRONTEND_URL` dùng `https://vanichlawhanoi.vn`, `CORS_ORIGINS` cho phép các origin cần thiết, Nginx nạp thêm `nginx/https-domain.conf`, và API/Nginx được tạo lại. Script deploy và giám sát đã được cập nhật trên VPS để kiểm tra cả tên miền và IP. PostgreSQL không bị thay đổi trong bước này. Frontend đã được build lại với URL tên miền cho SEO; canonical, Open Graph và sitemap đã được kiểm tra sau deploy.

Kiểm tra DNS, phản hồi website và chuyển hướng từ máy cá nhân (PowerShell trên Windows):

```powershell
Resolve-DnsName vanichlawhanoi.vn -Type A
Resolve-DnsName www.vanichlawhanoi.vn -Type A
curl.exe -I https://vanichlawhanoi.vn/vi
curl.exe -I https://www.vanichlawhanoi.vn/vi
```

Nếu DNS tại máy đang còn cache IP cũ, có thể kiểm tra riêng VPS và chứng chỉ mà không đổi DNS hệ thống:

```powershell
curl.exe --resolve vanichlawhanoi.vn:443:103.109.187.180 -I https://vanichlawhanoi.vn/vi
curl.exe --resolve www.vanichlawhanoi.vn:443:103.109.187.180 -I https://www.vanichlawhanoi.vn/vi
```

Lệnh `--resolve` chỉ kiểm tra kết nối tới IP được chỉ định, không chứng minh DNS công khai đã cập nhật ở mọi nơi. Truy cập website và API thành công cũng chưa thay thế kiểm thử đăng nhập, form, upload và các luồng nghiệp vụ.

```bash
systemctl status luatvanich-cert-renew.timer --no-pager
systemctl list-timers luatvanich-cert-renew.timer
systemctl status luatvanich-cert-renew.service --no-pager
journalctl -u luatvanich-cert-renew.service --since '7 days ago' --no-pager
```

File trong `/opt/luatvanich/certbot/conf` chứa khóa riêng TLS, không được đưa lên Git hay chia sẻ. Khi thay IP hoặc tên miền phải cập nhật chứng chỉ, Nginx, URL ứng dụng và kiểm tra gia hạn. Xem [hướng dẫn chứng chỉ IP của Let's Encrypt](https://letsencrypt.org/2026/03/11/shorter-certs-certbot.html).

## 7. Database và backup

### 7.1. Dữ liệu Neon

- Neon dùng PostgreSQL 18. Dự án được chuyển sang PostgreSQL 18 để tương thích phiên bản chính.
- URL Neon trong `.env` backend và trong script cũ được giữ lại dưới dạng comment theo yêu cầu. URL trong script được Git theo dõi có chứa thông tin đăng nhập: cần đổi mật khẩu Neon và xử lý lộ lọt/giới hạn truy cập theo quy trình của dự án; comment không bảo mật credential.
- Đã tạo dump Neon, khôi phục vào PostgreSQL local và đối chiếu 35 bảng cùng số bản ghi.
- Đã chép bản backup local lên VPS dưới tên `/opt/luatvanich/backups/staging-snapshot.sql.gz`, rồi khôi phục vào database VPS mới. Đã xác nhận VPS có 35 bảng; không coi việc này là xác nhận mọi chức năng nghiệp vụ.

Không chạy lại lệnh khôi phục bên dưới trên database đã có dữ liệu. Lệnh này đã được dùng với database mới/rỗng trên VPS:

```bash
set -o pipefail
gzip -dc /opt/luatvanich/backups/staging-snapshot.sql.gz | \
  docker exec -i luatvanich_postgres psql -X -q -v ON_ERROR_STOP=1 -U postgres -d luatvanich
```

Khi chuyển chính thức: tạm dừng ghi vào Neon, sao lưu bản mới nhất, khôi phục vào database đích phù hợp, đối chiếu và kiểm thử trước khi chuyển lưu lượng. Giữ bản Neon và backup để dự phòng. Backup có thể chứa dữ liệu khách hàng và cần được bảo vệ.

### 7.2. Backup tự động

`postgres_backup` được cấu hình `@daily`, múi giờ `Asia/Ho_Chi_Minh`, giữ 7 ngày, 4 tuần và 6 tháng. Đường dẫn trên VPS: `/opt/luatvanich/backups/postgres/`; thư mục local tương ứng nằm trong `backups/postgres/` và được Git bỏ qua.

```bash
cd /opt/luatvanich
docker compose up -d postgres_backup
docker compose exec -T postgres_backup /backup.sh
docker compose logs --tail=50 postgres_backup
```

Đã tạo backup thủ công trên VPS. Trước đó đã khôi phục thử backup local vào một database kiểm thử riêng và đối chiếu 35 bảng cùng số bản ghi; database kiểm thử được dọn sau đó. **Chưa cấu hình backup ngoài VPS**; cần chọn nơi lưu, thiết lập sao chép và kiểm tra khôi phục định kỳ. Không dùng `docker compose down -v` nếu cần giữ volume dữ liệu.

### 7.3. Migration production

Backend có `src/database/migration-cli.ts`, được build thành `dist/src/database/migration-cli.js` trong image API. Lệnh `status` đọc lịch sử và liệt kê migration; `run` chỉ chạy thủ công, sử dụng advisory lock PostgreSQL và transaction cho các migration. CI/CD không chạy migration tự động.

**Kết quả kiểm tra VPS ngày 19/12/2026:** có 34 bảng nghiệp vụ, bảng `migrations` có 0 bản ghi, và 11 migration trong image được liệt kê là pending. Đây không chứng minh chúng chưa được áp dụng bằng cách khác. Một số migration tạo hoặc xóa bảng và sửa dữ liệu, vì vậy chạy lại hoặc tự đánh dấu tất cả là đã áp dụng đều không an toàn. Công cụ chặn `run` khi có bảng nhưng lịch sử rỗng; chưa thay đổi schema hay ghi baseline trên VPS.

Đã thử công cụ với migration mẫu: xem trạng thái, chạy lần đầu, chạy lại và chặn schema có sẵn nhưng lịch sử rỗng đều thành công. Bản build cuối cũng được thử trong các database tạm riêng trên PostgreSQL VPS; các database tạm đã được xóa sau kiểm thử, database ứng dụng không chạy migration. Trên VPS, image hỗ trợ tạm `luatvanich-api:migration-cli-e37ab27` được tạo từ image API commit `e37ab27` cùng CLI đã build để **kiểm tra trạng thái**, không thay thế API đang chạy:

```bash
cd /opt/luatvanich
API_IMAGE=luatvanich-api:migration-cli-e37ab27 docker compose -f docker-compose.yml -f docker-compose.ip-https.yml run --rm -T --no-deps api node dist/src/database/migration-cli.js status
```

Sau khi push và deploy image API mới có CLI, có thể bỏ `API_IMAGE=...` để xem trạng thái của image đang cấu hình. Image hỗ trợ tạm chỉ gắn với bản `e37ab27`; không dùng nó để quyết định migration cho phiên bản khác.

Trước khi chạy migration thật: xác định database nguồn, dừng ghi trong thời gian bảo trì, backup và thử khôi phục; so sánh schema **và các thay đổi dữ liệu** với từng migration, thiết kế và duyệt baseline trên bản sao. Chỉ sau khi giải quyết lịch sử và kiểm thử an toàn, chạy lệnh sau bằng image API đúng phiên bản. `flock` dùng chung khóa với deploy tự động, nhưng không tự dừng các request ghi; cần bảo trì riêng:

```bash
cd /opt/luatvanich
flock -w 30 /run/lock/luatvanich-deploy.lock docker compose -f docker-compose.yml -f docker-compose.ip-https.yml run --rm -T --no-deps api node dist/src/database/migration-cli.js run
```

Không chạy lệnh `run` hoặc fake/baseline để vượt qua cảnh báo hiện tại. Không giả định chuỗi migration cũ có thể khởi tạo một database hoàn toàn mới; cần kiểm thử và chuẩn bị migration nền riêng nếu muốn hỗ trợ trường hợp đó.

### 7.4. Giám sát ghi journal

`luatvanich-monitor.timer` chạy khoảng mỗi 5 phút trên VPS. `deploy/monitor_vps.py` kiểm tra RAM khả dụng dưới 15%, ổ `/` sử dụng từ 85%, backup mới nhất quá 36 giờ hoặc không tồn tại, trạng thái container, HTTPS website/API, chứng chỉ còn dưới 48 giờ và timer gia hạn. Khi có cảnh báo, service trả mã lỗi và ghi `WARNING` vào journal; kết quả bình thường cũng được ghi lại.

```bash
systemctl status luatvanich-monitor.timer --no-pager
systemctl list-timers luatvanich-monitor.timer
systemctl start luatvanich-monitor.service
journalctl -u luatvanich-monitor.service --since '24 hours ago' --no-pager
```

Đã cài timer và chạy thử thành công trên VPS; bản cập nhật kiểm tra cả chứng chỉ IP và tên miền, cùng website/API trên tên miền qua loopback có SNI. Kiểm tra loopback không xác nhận DNS công khai đã lan truyền. **Chưa có gửi Telegram/email, cảnh báo ngoài VPS hay cảnh báo nếu cả VPS ngừng hoạt động.** Kiểm tra tuổi backup chỉ xác nhận file tồn tại và thời gian cập nhật, không xác nhận nội dung khôi phục được.

## 8. CI và image registry

Workflow `.github/workflows/ci.yml` trong workspace được cấu hình:

1. Push hoặc pull request: cài dependency, test và build frontend/backend.
2. Sau khi các kiểm tra thành công: build Docker image cho API và web.
3. Chỉ với push lên `main`: publish lên GHCR, tag theo SHA đầy đủ của commit.
4. Pull request và chạy thủ công: build image nhưng không publish hoặc deploy.
5. Sau khi hai image của push `main` được publish thành công, job deploy dùng SSH key giới hạn để VPS tải đúng cặp image. VPS kiểm tra commit còn là HEAD của `main`, cập nhật API và web, sau đó kiểm tra website và API qua HTTPS. Nếu khởi động hoặc kiểm tra thất bại, script khôi phục cấu hình image trước đó và thử chạy lại.

Tên image dự kiến:

```text
ghcr.io/henruysun2511/luatvanich-api:<commit-sha>
ghcr.io/henruysun2511/luatvanich-web:<commit-sha>
```

Workflow đã qua `actionlint`; các Dockerfile đã build local. Khi dùng image từ GHCR, `API_IMAGE` và `WEB_IMAGE` trong `.env` VPS phải cùng trỏ đến một commit có cả hai image được build thành công. Job deploy cấp token đọc GHCR tạm thời cho VPS qua kết nối SSH; thông tin đăng nhập registry chỉ được lưu tạm trong quá trình kéo image. Khi cập nhật thủ công với package private, người vận hành cần xác thực registry trước:

Lần kiểm thử deploy tự động cho commit `e37ab27` đã hoàn tất thành công: VPS chạy cả hai image GHCR cùng SHA và website/API trả HTTP 200. Lần trước đó bị từ chối do kiểm tra định dạng token; script đã được sửa và cập nhật trên VPS. Một lần build frontend gặp lỗi tải Google Fonts, sau khi chạy lại thì thành công. [Xem kết quả Actions](https://github.com/henruysun2511/luatvanich/actions/runs/50485932486).

```bash
cd /opt/luatvanich
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml pull api web
docker compose -f docker-compose.yml -f docker-compose.ip-https.yml up -d --no-build api web nginx
```

SSH key dùng bởi Actions được giới hạn chỉ chạy `/opt/luatvanich/deploy/deploy_release.py`; host key đã xác minh. GitHub Actions secrets `VPS_DEPLOY_PRIVATE_KEY` và `VPS_KNOWN_HOSTS` chứa thông tin kết nối; không ghi giá trị của chúng vào tài liệu. Key quản trị trên máy Windows là key riêng, khác key deploy. Script deploy được cài riêng trên VPS: khi sửa script trong repository phải cập nhật bản trên VPS bằng SSH quản trị trước khi dựa vào thay đổi đó. Kiểm tra kết quả thực tế trong tab Actions; cấu hình repo, GitHub secrets, quyền đọc GHCR và script trên VPS đều cần hoạt động.

Pipeline chỉ cập nhật image API và web; không tự sao chép Compose/Nginx, chạy migration hay khôi phục database. Rollback image không thể tự hoàn tác thay đổi schema. Với thay đổi database hoặc hạ tầng, cần kế hoạch và thao tác riêng. Hai kiểm tra HTTP là kiểm tra cơ bản, không thay thế kiểm thử toàn bộ nghiệp vụ.

## 9. Việc còn lại trước khi vận hành chính thức

1. Theo dõi DNS lan truyền và xác nhận tên miền chính cùng `www` từ các mạng khác nhau; kiểm tra thêm cookie và các luồng đăng nhập trên tên miền mới.
2. Duy trì gia hạn HTTPS cho cả IP lẫn tên miền trong giai đoạn chuyển đổi và cấu hình cảnh báo nếu gia hạn thất bại.
3. Xem lại firewall và cách Docker publish cổng; xác nhận SSH, HTTP và HTTPS theo nhu cầu, không mở PostgreSQL/API trực tiếp ra Internet.
4. Đối chiếu schema/dữ liệu với lịch sử migration rỗng, thống nhất baseline và thử trên bản sao trước khi chạy migration production.
5. Chuyển bản dữ liệu Neon mới nhất theo kế hoạch dừng ghi và kiểm thử. Cấu hình SMTP và backup ngoài VPS.
6. Kiểm thử đăng nhập, phân quyền, nội dung song ngữ, upload ảnh, form, email, backup/khôi phục và khởi động lại dịch vụ. Đo tải trên gói 2 GB RAM; kết quả RAM lúc nhàn rỗi không bảo đảm khả năng chịu tải.
7. Chọn kênh nhận cảnh báo và giám sát ngoài VPS; rà soát các cảnh báo dependency do `npm audit` báo khi build; theo dõi CI/CD, dung lượng image và kiểm tra kế hoạch rollback định kỳ.
