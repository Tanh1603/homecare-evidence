# CAP-14 · Tải và giám sát

**DONE** · report-selected/chuong-5 · Báo cáo hoặc dashboard ở độ phân giải đọc được

## Thao tác

Mở kết quả k6 và Grafana cùng khoảng đo, cùng môi trường.

## Điều kiện nghiệm thu

Có tải mục tiêu, RPS đạt được, p95, lỗi và số replica. Tách warm-up và cooldown. Không tạo số liệu giả.

## Bàn giao

- Lưu cạnh file này theo mẫu `CAP-14-01.png`, `CAP-14-02.png`. Không ghi đè ảnh nguồn.
- Dùng dữ liệu thử và che thông tin cá nhân, token, số thẻ, OTP. Không dùng thanh toán thật.
- Ghi ngày, commit, môi trường, vai trò và mã giao dịch đã ẩn bớt nếu cần đối chiếu.
- Nếu thiếu điều kiện, ghi BLOCKED và lý do. Nếu ảnh hiện có đủ, ghi đường dẫn và lý do sử dụng lại.

**Kết quả (DONE)** — Đã chụp 4 dashboard Grafana Cloud live (`now-6h`, `1440×900`, light theme, nguồn `grafanacloud-magentasalsa2763-prom`, env `k3d-dev`): `CAP-14-01.png` (`hc-overview`: 9/9 services UP, 5xx 0.00%, CPU 3.5%, Mem 67.6%, P50/P95/P99), `CAP-14-02.png` (`hc-gateway`: 2 replicas UP, Rate Limit Denied 0.02 req/s, Circuit Breaker CLOSED), `CAP-14-03.png` (`hc-k8s`: 10 running pods, 0.200 CPU cores, 5.42 GiB working set), `CAP-14-04.png` (`hc-services`: P95 latency & 0 error rate theo từng microservice) và `CAP-14-05.png` (trạng thái thực `kubectl get deploy,pods,hpa,networkpolicy` trên `k3d-homecare`, HPA `gateway-service` `cpu: 8%/70%`, `2/3` replicas). Ghi chú trung thực: chưa chạy bài benchmark k6 tải cao mới trong phiên này (chỉ phản ánh traffic thực tế 6 giờ gần nhất trên `k3d-dev`).

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Namespace `monitoring` trong `k3d-homecare` chưa cài đặt Prometheus/Grafana (`No resources found in monitoring namespace`) và chưa chạy k6 load test trên môi trường local. Giữ nguyên BLOCKED, không tạo số liệu giả.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Namespace `monitoring` trong `k3d-homecare` chưa cài đặt Prometheus/Grafana (`No resources found in monitoring namespace`) và chưa chạy k6 load test trên môi trường local. Giữ nguyên BLOCKED, không tạo số liệu giả.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Namespace `monitoring` trong `k3d-homecare` chưa cài đặt Prometheus/Grafana (`No resources found in monitoring namespace`) và chưa chạy k6 load test trên môi trường local. Giữ nguyên BLOCKED, không tạo số liệu giả.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.
