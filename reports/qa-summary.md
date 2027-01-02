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
- **Load test live trên `k3d-homecare` (2026-12-29, port-forward `18080`, warm-up `5 VUs × 2s` + 3 bậc × `10s`, kết quả lưu tại `docs/QA/results/load-test-k3d-2026-12-29.json`):**
  - `10 VUs`: `117 req`, `9.92 RPS`, `p50=481.07 ms`, `p95=2854.74 ms`, `p99=3153.74 ms`, `err=0.0%`
  - `25 VUs`: `176 req`, `15.67 RPS`, `p50=429.84 ms`, `p95=6180.70 ms`, `p99=7330.79 ms`, `err=21.02%`
  - `50 VUs`: `1299 req`, `125.96 RPS`, `p50=237.79 ms`, `p95=2185.05 ms`, `p99=2601.74 ms`, `err=84.37%` (do nghẽn port-forward đơn lẻ + giới hạn tốc độ Gateway; cần đối chiếu thêm qua Grafana Cloud / Ingress trực tiếp)
  - **HPA scale-out thực tế trên `k3d-homecare`:** trước tải `gateway-service` `cpu: 7%/70%` (`2/2` replicas) → cuối tải tăng vọt **`cpu: 101%/70%`** → trong pha cooldown HPA **tự động mở rộng từ `2` lên `3` pod Ready** (`gateway-service-678b694b45-pkqwb`, `cpu: 10%/70%`).
- **Xác minh live qua `ngrok` (`quantal-namely-lulu.ngrok-free.dev -> 18080`):**
  - `GET /api/v1/payments/vnpay/ipn` (hash giả): trả **`200 {"RspCode":"97","Message":"Invalid Checksum"}`** — xác nhận tunnel thông tuyến tới `commerce-service` và từ chối chữ ký sai đúng chuẩn.
- **Xác minh live `J11` P0.2 (danh sách merchant có sản phẩm AC lắp đặt):**
  - `d7dfe91d-...`: `AC_REPAIR_INSTALL=2`, `WATER_PURIFIER_SERVICE=0`
  - `957d5ea6-...`: `AC_REPAIR_INSTALL=2`, `WATER_PURIFIER_SERVICE=0`
  - `74dd6bdc-...`: `AC_REPAIR_INSTALL=0`, `WATER_PURIFIER_SERVICE=3`
- **Xác minh live `J20` optimistic lock:** `PATCH /api/v1/cart/items/{id}` với `expectedVersion=999999` (current=`21`) trả **`409 CART_VERSION_CONFLICT`**.
- **Baseline lịch sử (2026-12-21, DEV local `8080`):** `docs/QA/results/load-test-2026-12-21.json` (`10 VUs: 170.42 RPS, p95 121.12ms`, `25 VUs: 201.88 RPS, p95 404.18ms`, `50 VUs: 191.20 RPS, p95 848.54ms`, `0% errors`).
- **Maestro E2E trên `emulator-5554` (`Medium_Phone_API_37.0`, Maestro `2.14.0`, lưu tại `docs/QA/results/maestro-run-2026-12-29.json`):** **`10/10 PASS`**
  - Customer (`7/7 PASS`): `ai-assistant.yaml` (đã sửa placeholder thành `"Mô tả thiết bị, mã lỗi hoặc đính kèm ảnh..."`), `booking-without-device.yaml`, `booking-service.yaml`, `checkout-product.yaml`, `checkout-installation.yaml`, `accept-booking.yaml`, `review-service.yaml`.
  - Technician (`3/3 PASS`): `accept-job.yaml`, `start-job.yaml`, `complete-job.yaml`.
  - Lưu ý Windows: truyền `-e EVIDENCE_DIR=build/maestro-ev` (đường dẫn tương đối dấu `/`) để `takeScreenshot` hoạt động ổn định.
- **QA56:** Bộ Maestro Android `10/10 PASS` (tách biệt với số ca `J01–J20` và unit test; chưa chạy lại script orchestrator QA56 đầy đủ 56 ca).
- **Load test live trên `k3d-homecare` (2026-12-29, port-forward `18080`, warm-up `5 VUs × 2s` + 3 bậc × `10s`, kết quả lưu tại `docs/QA/results/load-test-k3d-2026-12-29.json`):**
  - `10 VUs`: `117 req`, `9.92 RPS`, `p50=481.07 ms`, `p95=2854.74 ms`, `p99=3153.74 ms`, `err=0.0%`
  - `25 VUs`: `176 req`, `15.67 RPS`, `p50=429.84 ms`, `p95=6180.70 ms`, `p99=7330.79 ms`, `err=21.02%`
  - `50 VUs`: `1299 req`, `125.96 RPS`, `p50=237.79 ms`, `p95=2185.05 ms`, `p99=2601.74 ms`, `err=84.37%` (do nghẽn port-forward đơn lẻ + giới hạn tốc độ Gateway; cần đối chiếu thêm qua Grafana Cloud / Ingress trực tiếp)
  - **HPA scale-out thực tế trên `k3d-homecare`:** trước tải `gateway-service` `cpu: 7%/70%` (`2/2` replicas) → cuối tải tăng vọt **`cpu: 101%/70%`** → trong pha cooldown HPA **tự động mở rộng từ `2` lên `3` pod Ready** (`gateway-service-678b694b45-pkqwb`, `cpu: 10%/70%`).
- **Xác minh live qua `ngrok` (`quantal-namely-lulu.ngrok-free.dev -> 18080`):**
  - `GET /api/v1/payments/vnpay/ipn` (hash giả): trả **`200 {"RspCode":"97","Message":"Invalid Checksum"}`** — xác nhận tunnel thông tuyến tới `commerce-service` và từ chối chữ ký sai đúng chuẩn.
- **Xác minh live `J11` P0.2 (danh sách merchant có sản phẩm AC lắp đặt):**
  - `d7dfe91d-...`: `AC_REPAIR_INSTALL=2`, `WATER_PURIFIER_SERVICE=0`
  - `957d5ea6-...`: `AC_REPAIR_INSTALL=2`, `WATER_PURIFIER_SERVICE=0`
  - `74dd6bdc-...`: `AC_REPAIR_INSTALL=0`, `WATER_PURIFIER_SERVICE=3`
- **Xác minh live `J20` optimistic lock:** `PATCH /api/v1/cart/items/{id}` với `expectedVersion=999999` (current=`21`) trả **`409 CART_VERSION_CONFLICT`**.
- **Baseline lịch sử (2026-12-21, DEV local `8080`):** `docs/QA/results/load-test-2026-12-21.json` (`10 VUs: 170.42 RPS, p95 121.12ms`, `25 VUs: 201.88 RPS, p95 404.18ms`, `50 VUs: 191.20 RPS, p95 848.54ms`, `0% errors`).
- **Maestro E2E trên `emulator-5554` (`Medium_Phone_API_37.0`, Maestro `2.14.0`, lưu tại `docs/QA/results/maestro-run-2026-12-29.json`):** **`10/10 PASS`**
  - Customer (`7/7 PASS`): `ai-assistant.yaml` (đã sửa placeholder thành `"Mô tả thiết bị, mã lỗi hoặc đính kèm ảnh..."`), `booking-without-device.yaml`, `booking-service.yaml`, `checkout-product.yaml`, `checkout-installation.yaml`, `accept-booking.yaml`, `review-service.yaml`.
  - Technician (`3/3 PASS`): `accept-job.yaml`, `start-job.yaml`, `complete-job.yaml`.
  - Lưu ý Windows: truyền `-e EVIDENCE_DIR=build/maestro-ev` (đường dẫn tương đối dấu `/`) để `takeScreenshot` hoạt động ổn định.
- **Seed chuẩn hóa `2.3.0` (`homecare-api#64` hợp nhất vào `#65`, chạy non-destructive ngày 30/12/2026):** `16` danh mục, `6` tổ chức, `12` KTV, **`80` gói dịch vụ công khai**, **`197` sản phẩm** (`37` tạo mới, **`imageCoveragePct=100.0%`**), `18` hộ gia đình, `68` thiết bị (`496` HTTP requests, `386.9s`, exit `0`; `validate_catalog.py` PASS, `45/45` `seed/tests` PASS).
- **QA56 Orchestrator đầy đủ (`docs/QA/results/2026-12-30_qa56/`, `663.81s`, `126` file minh chứng):** **`52/56 PASS` (`92.9%` tổng thể, `100%` trên 52 ca tự động đạt/không đạt), `0 FAIL`, `0 BLOCKED` (đã chạy live `QA23` Org resume `200 IN_PROGRESS` và `QA24` Tech RBAC `403 RESOURCE_FORBIDDEN` trên booking `274bb993-...`), `4 NEEDS_REVIEW` (`QA34`, `QA42`, `QA43` TalkBack, `QA44` FCM push nền), `0 NOT_RUN`**. (Tách biệt hoàn toàn với `J01–J20` và unit test.)

## 4. Lỗi / việc cần xử lý theo repo

- **`homecare-evidence`:** Đã hoàn tất khử trùng 264 bản sao PNG và chuẩn hóa cấu trúc. Cần kiểm tra che số thẻ thử nghiệm trên ảnh `j10-02-vnpay-sandbox-page-web.png` trước khi công khai.
- **`homecare-api` / hạ tầng TEST:** Cần endpoint nhận IPN VNPAY Sandbox công khai (ví dụ tunnel cô lập) để hoàn tất bước cuối J10 và phần sau IPN của J11.
- **Kịch bản chưa chạy (`NOT_RUN` / `PARTIAL`):** Chạy bổ sung J01 (log API), J03, J04, J06, J07 (chặn đánh giá trùng), J08, J13 (hết hạn), J14 (Org view), J17, J18, J20 (cặp ảnh reload song song) khi bật môi trường TEST cô lập.
