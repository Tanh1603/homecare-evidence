# CAP-06 · Đối chiếu mua kèm lắp đặt

**BLOCKED** · 02-android-native/customer · Android Native 1080×2400, đúng ứng dụng và vai trò

## Thao tác

Kiểm tra lại 4c_01–08. Chọn sản phẩm, dịch vụ phù hợp và mở lịch liên kết sau giao dịch sandbox.

## Điều kiện nghiệm thu

Chỉ chụp bổ sung khi thiếu liên kết. Ghi cùng mã đơn, mã lịch và trạng thái nghiệm thu. Nếu thiếu sandbox ghi BLOCKED.

## Bàn giao

- Lưu cạnh file này theo mẫu `CAP-06-01.png`, `CAP-06-02.png`. Không ghi đè ảnh nguồn.
- Dùng dữ liệu thử và che thông tin cá nhân, token, số thẻ, OTP. Không dùng thanh toán thật.
- Ghi ngày, commit, môi trường, vai trò và mã giao dịch đã ẩn bớt nếu cần đối chiếu.
- Nếu thiếu điều kiện, ghi BLOCKED và lý do. Nếu ảnh hiện có đủ, ghi đường dẫn và lý do sử dụng lại.

**Kết quả (BLOCKED)** — Đã sửa triệt để P0.2 ở API (`provider-service`, `commerce-service` fail-closed), backfill `52/52` sản phẩm lắp đặt có `defaultInstallCategory` và đồng bộ Web/Android. Luồng thanh toán VNPay sandbox + tạo lịch lắp đặt liên kết trên Android cần callback IPN VNPay sandbox tới k3d local nên đánh dấu BLOCKED.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã sửa triệt để P0.2 ở API (`provider-service`, `commerce-service` fail-closed), backfill `52/52` sản phẩm lắp đặt có `defaultInstallCategory` và đồng bộ Web/Android. Luồng thanh toán VNPay sandbox + tạo lịch lắp đặt liên kết trên Android cần callback IPN VNPay sandbox tới k3d local nên đánh dấu BLOCKED.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã sửa triệt để P0.2 ở API (`provider-service`, `commerce-service` fail-closed), backfill `52/52` sản phẩm lắp đặt có `defaultInstallCategory` và đồng bộ Web/Android. Luồng thanh toán VNPay sandbox + tạo lịch lắp đặt liên kết trên Android cần callback IPN VNPay sandbox tới k3d local nên đánh dấu BLOCKED.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã sửa triệt để P0.2 ở API (`provider-service`, `commerce-service` fail-closed), backfill `52/52` sản phẩm lắp đặt có `defaultInstallCategory` và đồng bộ Web/Android. Luồng thanh toán VNPay sandbox + tạo lịch lắp đặt liên kết trên Android cần callback IPN VNPay sandbox tới k3d local nên đánh dấu BLOCKED.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.
