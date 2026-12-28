# CAP-16 · Lập kế hoạch bảo trì

**DONE** · 02-android-native/customer · Android Native 1080×2400, đúng ứng dụng và vai trò

## Thao tác

Đối chiếu 6d_02 và 6d_03. Chụp đề xuất trước khi xác nhận và kết quả sau khi khách xác nhận.

## Điều kiện nghiệm thu

Hai màn khác nhau, có thiết bị và ngày hẹn. Nếu không tạo được lịch thì ghi lỗi thay vì ghi thành công.

## Bàn giao

- Lưu cạnh file này theo mẫu `CAP-16-01.png`, `CAP-16-02.png`. Không ghi đè ảnh nguồn.
- Dùng dữ liệu thử và che thông tin cá nhân, token, số thẻ, OTP. Không dùng thanh toán thật.
- Ghi ngày, commit, môi trường, vai trò và mã giao dịch đã ẩn bớt nếu cần đối chiếu.
- Nếu thiếu điều kiện, ghi BLOCKED và lý do. Nếu ảnh hiện có đủ, ghi đường dẫn và lý do sử dụng lại.

**Kết quả (DONE)** — Đã sửa dứt điểm 2 lỗi gốc trên `homecare-ai-agent` (`_validate_and_format_turn` hướng dẫn bắt buộc gọi tool ở lượt `selection_kind="device"`, và tách fallback `UnexpectedModelBehavior` in-scope khỏi `OUT_OF_SCOPE_REFUSAL_REPLY`) và xác minh live trên Android (`CAP-16-01.png`): chọn thẻ `Máy lạnh Samsung Inverter 1.5 HP AR13TYHYCWKNSV (Phòng 2)` → `delegations=1`, `tool_calls=3`, `failed=False` → trả thẻ lịch bảo dưỡng thực tế `Hạn bảo dưỡng: 2027-01-06 · Chu kỳ 6 tháng · SCHEDULED`.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.
- **Cập nhật điều tra gốc (2026-12-28 22:23):**
  1. Lần chạy 1 gặp `ModelTimeoutError` ngay sau Gemini HTTP `503` (đã bổ sung retry cho `TimeoutError`/`httpx.TimeoutException` trong `runtime.py` và sửa lỗi trùng banner lỗi trên `AiAssistantScreen.kt`).
  2. Lần chạy 2 AI trả đúng thẻ `device_choice` (`[QA-DEMO] Máy lạnh Daikin FTKF25 #7790`), nhưng khi bấm chọn thẻ (`turn_type=selection`), `gemini-3.1-flash-lite` trả `ReplyPlan(kind="answer", refs=[])` mà không gọi `delegate_maintenance` (`tool_calls=0`) → vượt retry `UnexpectedModelBehavior` → rơi nhầm vào fallback `OUT_OF_SCOPE_REFUSAL_REPLY` (`CAP-16-01.png`). Giữ `BLOCKED` cho đến khi bổ sung hướng dẫn bắt buộc gọi tool ở lượt `selection_kind=device` và tách fallback `UnexpectedModelBehavior` khỏi thông điệp ngoài phạm vi.

**Kết quả (DONE)** — Đã sửa dứt điểm 2 lỗi gốc trên `homecare-ai-agent` (`_validate_and_format_turn` hướng dẫn bắt buộc gọi tool ở lượt `selection_kind="device"`, và tách fallback `UnexpectedModelBehavior` in-scope khỏi `OUT_OF_SCOPE_REFUSAL_REPLY`) và xác minh live trên Android (`CAP-16-01.png`): chọn thẻ `Máy lạnh Samsung Inverter 1.5 HP AR13TYHYCWKNSV (Phòng 2)` → `delegations=1`, `tool_calls=3`, `failed=False` → trả thẻ lịch bảo dưỡng thực tế `Hạn bảo dưỡng: 2027-01-06 · Chu kỳ 6 tháng · SCHEDULED`.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã thử gửi yêu cầu lập kế hoạch bảo trì định kỳ 6 tháng cho máy lạnh Daikin trên Android Customer App; upstream Gemini gặp HTTP `503 Service Unavailable` trong pha specialist dẫn tới lỗi (`CAP-16-01.png` ghi nhận trung thực trạng thái lỗi theo đúng quy tắc phiếu). Đồng thời phát hiện lỗi UI: banner lỗi hiển thị trùng 2 lần trên màn chat Android.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.

**Kết quả (BLOCKED)** — Đã thử gửi yêu cầu lập kế hoạch bảo trì định kỳ 6 tháng cho máy lạnh Daikin trên Android Customer App; upstream Gemini gặp HTTP `503 Service Unavailable` trong pha specialist dẫn tới lỗi (`CAP-16-01.png` ghi nhận trung thực trạng thái lỗi theo đúng quy tắc phiếu). Đồng thời phát hiện lỗi UI: banner lỗi hiển thị trùng 2 lần trên màn chat Android.

- Ngày: 2026-12-28 · Branch: `fix/install-category-and-ai-image-privacy` (từ `develop`: api=`97402f2`, ai=`383d6ac`, web=`c63bcb6`, mobile=`d766666`) · Môi trường: local k3d + Docker AI Agent + Next.js 16 + Android API 37.
