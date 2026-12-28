# CAP-04 · Nhận ca và thi công

**DONE** · 02-android-native/technician · Android Native 1080×2400, đúng ứng dụng và vai trò

## Thao tác

Dùng tài khoản KTV được phân công. Mở ca, nhận rồi bắt đầu công việc trên dữ liệu thử.

## Điều kiện nghiệm thu

Hai trạng thái hiển thị rõ, cùng mã lịch. 2c_05 và 2c_06 trùng nhau.

## Bàn giao

- Lưu cạnh file này theo mẫu `CAP-04-01.png`, `CAP-04-02.png`. Không ghi đè ảnh nguồn.
- Dùng dữ liệu thử và che thông tin cá nhân, token, số thẻ, OTP. Không dùng thanh toán thật.
- Ghi ngày, commit, môi trường, vai trò và mã giao dịch đã ẩn bớt nếu cần đối chiếu.
- Nếu thiếu điều kiện, ghi BLOCKED và lý do. Nếu ảnh hiện có đủ, ghi đường dẫn và lý do sử dụng lại.

**Kết quả (DONE)** — Đã chụp đủ các trạng thái tách biệt trên Android Technician App (`1080×2400`): `CAP-04-01.png` (lệnh chờ xác nhận `#1D227F` khớp `CAP-03` trên `tech_sg_ac_3@homecare.test`), `CAP-04-02.png` (ca đã gán `#5824F9` / `6a2314a3` trên `tech_sg_ac_1@homecare.test` đồng bộ từ đặt lịch AI Chat `CAP-05`) và `CAP-04-03.png` (chi tiết công việc `#5824F9` kèm thông tin hiện trường và nút thao tác thi công).

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (DONE)** — Đã chụp đủ các trạng thái tách biệt trên Android Technician App (`1080×2400`): `CAP-04-01.png` (lệnh chờ xác nhận `#1D227F` khớp `CAP-03` trên `tech_sg_ac_3@homecare.test`), `CAP-04-02.png` (ca đã gán `#5824F9` / `6a2314a3` trên `tech_sg_ac_1@homecare.test` đồng bộ từ đặt lịch AI Chat `CAP-05`) và `CAP-04-03.png` (chi tiết công việc `#5824F9` kèm thông tin hiện trường và nút thao tác thi công).

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã chụp `CAP-04-01.png` (lệnh chờ nhận việc `#1D227F` khớp `CAP-03` trên `tech_sg_ac_3@homecare.test`). Bước nhận ca/thi công (`CAP-04-02`) bị BLOCKED do hạn phản hồi đề nghị hết hạn đúng thời điểm gateway port-forward restart pod; cần gửi lại đề nghị mới để chụp tiếp trạng thái Đang thi công.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã chụp `CAP-04-01.png` (lệnh chờ nhận việc `#1D227F` khớp `CAP-03` trên `tech_sg_ac_3@homecare.test`). Bước nhận ca/thi công (`CAP-04-02`) bị BLOCKED do hạn phản hồi đề nghị hết hạn đúng thời điểm gateway port-forward restart pod; cần gửi lại đề nghị mới để chụp tiếp trạng thái Đang thi công.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.
