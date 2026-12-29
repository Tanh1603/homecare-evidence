# Tổng hợp QA, chuẩn hóa SHA-256 và đối chiếu kho minh chứng

## 1. Thống kê chuẩn hóa ảnh (SHA-256)

- **Tổng số PNG trước chuẩn hóa (theo Git):** **446 tệp**
- **Tổng số PNG độc bản sau khử trùng SHA-256:** **182 tệp** (`0` ảnh lỗi/hỏng)
- **Số bản sao trùng byte đã loại bỏ (`git rm`):** **264 tệp**
- **Ảnh dài cũ được giữ để truy vết nhưng loại khỏi bản nộp (`selected=no`):** `screenshots/web-desktop/customer/ui-05-product-detail-install-legacy-long.png` (`1440×1521`, đã thay thế bởi `j11-01-product-detail-install-web.png`)
- **Tài liệu Word gốc (`output/`):** giữ nguyên không chỉnh sửa.

### Phân bổ ảnh theo thư mục chuẩn

| Thư mục | Số lượng PNG |
|---|---:|
| `screenshots/android/customer/` | 65 |
| `screenshots/android/guest/` | 2 |
| `screenshots/android/technician/` | 12 |
| `screenshots/operations/` | 7 |
| `screenshots/web-desktop/admin/` | 14 |
| `screenshots/web-desktop/customer/` | 31 |
| `screenshots/web-desktop/guest/` | 3 |
| `screenshots/web-desktop/organization/` | 33 |
| `screenshots/web-desktop/technician/` | 3 |
| `screenshots/web-responsive/admin/` | 2 |
| `screenshots/web-responsive/customer/` | 4 |
| `screenshots/web-responsive/guest/` | 2 |
| `screenshots/web-responsive/organization/` | 2 |
| `screenshots/web-responsive/technician/` | 2 |

## 2. Trạng thái CI/PR tại thời điểm đối chiếu (nội bộ)

| Repository | PR | Nhánh | SHA thực kiểm | Kết quả CI |
|---|---:|---|---|---|
| `Tanh1603/homecare-api` | #65 | `fix/install-category-and-ai-image-privacy` | `cfa519af8414f9bf8291f8f2241e6fd9be5094fe` | **PASS** (`Test, integration test and package`, `Validate DEV/demo seed`) |
| `Tanh1603/homecare-web` | #36 | `fix/install-category-and-ai-image-privacy` | `98eff70c9bb8354e21e06fff12d092f4c0f80d12` | **PASS** (`Lint, test and standalone build`, Vercel) |
| `Tanh1603/homecare-mobile` | #39 | `fix/install-category-and-ai-image-privacy` | `d49c551a150792fc7317de79e53cff7bd77069d6` | **PASS** (`Unit Test and Lint`) |
| `Tanh1603/homecare-ai-agent` | #15 | `fix/install-category-and-ai-image-privacy` | `ae4f069e68d64626d582a3cdad8be1841f395280` | **PASS** (`checks`, `Azure deployment script`) |

> **Lưu ý:** Đã khắc phục lỗi `CommerceV02MigrationAndBrokerPostgresRabbitIT:233` (bổ sung `defaultInstallCategory` và `setCategory` vào fixture test sau khi siết guard fail-closed P0.2) — CI `homecare-api#65` đã chạy lại và **PASS 100%**.

## 3. Kiểm tra bổ sung

- **AI ảnh riêng tư (P1.2):** Đã kiểm chứng trước đó qua endpoint `GET /api/v1/media/{mediaId}/read-url`: chủ sở hữu `200 OK`, tài khoản khách hàng khác `403 Forbidden`, chưa đăng nhập `401 Unauthorized`.
- **AI đa ảnh (P1.1):** Đã bổ sung kiểm thử đơn vị trong `homecare-ai-agent#15` (`AI_MAX_IMAGES_PER_TURN=3`, handoff `media_id` qua Redis, `BinaryContent` đa ảnh).
- **Kubernetes (`k3d-homecare`):** Đang chạy ổn định `10/10` pods Ready (`gateway-service` `2/2`, HPA `cpu: 8%/70%`, `min=2`, `max=3`), hai container `homecare-ai-agent-prod-ai-api-1` và `homecare-ai-agent-prod-ai-worker-1` đều `healthy`.
- **Load test (k6 / baseline lịch sử 2026-12-21):** Baseline đọc DEV local đã ghi nhận tại `docs/QA/results/load-test-2026-12-21.json` (`10 VUs: 170.42 RPS, p95 121.12ms`, `25 VUs: 201.88 RPS, p95 404.18ms`, `50 VUs: 191.20 RPS, p95 848.54ms`, `0% errors`). Chưa chạy lại đợt benchmark k6 mới trực tiếp trên `k3d-homecare` trong phiên này (ghi nhận **BLOCKED** cho benchmark mới).
- **QA56:** Không chạy lại toàn bộ 56 ca E2E live trong phiên này; tách bạch hoàn toàn với số ca J01–J20 và unit test.

## 4. Lỗi / việc cần xử lý theo repo

- **`homecare-evidence`:** Đã hoàn tất khử trùng 264 bản sao PNG và chuẩn hóa cấu trúc. Cần kiểm tra che số thẻ thử nghiệm trên ảnh `j10-02-vnpay-sandbox-page-web.png` trước khi công khai.
- **`homecare-api` / hạ tầng TEST:** Cần endpoint nhận IPN VNPAY Sandbox công khai (ví dụ tunnel cô lập) để hoàn tất bước cuối J10 và phần sau IPN của J11.
- **Kịch bản chưa chạy (`NOT_RUN` / `PARTIAL`):** Chạy bổ sung J01 (log API), J03, J04, J06, J07 (chặn đánh giá trùng), J08, J13 (hết hạn), J14 (Org view), J17, J18, J20 (cặp ảnh reload song song) khi bật môi trường TEST cô lập.
