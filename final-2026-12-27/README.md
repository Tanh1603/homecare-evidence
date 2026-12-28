# Bộ ảnh minh họa chuẩn Khóa luận Tốt nghiệp — HomeCare (`final-2026-12-27`)

Bộ ảnh này tổng hợp **52 ảnh đã kiểm chứng trực tiếp** từ hệ thống chạy thật (`homecare-api` trên k3d + `homecare-ai-agent` Docker + `homecare-web` Next.js + `homecare-mobile` Android Customer & Technician trên `emulator-5554`), đã loại bỏ toàn bộ ảnh rác (skeleton đang tải, giỏ hàng trống, ảnh lỗi, ảnh trùng lặp).

> **Lưu ý:** Bộ ảnh cũ tại `docs/QA/thesis-figures/flows/` vẫn được giữ nguyên để không làm hỏng các liên kết trong bản `.docx` trước đó.

---

## 01. Storefront & Danh mục dịch vụ / sản phẩm (`01-storefront-catalog/` — 7 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `01a_web_home_desktop.png` | Web Customer | Trang chủ full-width kèm Hero, danh mục dịch vụ và sản phẩm nổi bật |
| `01b_web_home_responsive.png` | Web Mobile | Giao diện Trang chủ responsive trên màn hình di động |
| `01c_web_services_catalog.png` | Web Customer | Danh mục dịch vụ gia đình có bộ lọc khu vực, giá và danh mục |
| `01d_web_service_detail.png` | Web Customer | Trang chi tiết gói dịch vụ với ảnh thực tế, giá, chính sách khảo sát và đánh giá |
| `01e_web_products_catalog.png` | Web Customer | Danh mục thiết bị & linh kiện gia đình |
| `01f_web_product_detail_install.png` | Web Customer | Chi tiết sản phẩm hỗ trợ tùy chọn mua kèm gói lắp đặt |
| `01g_mobile_customer_home.png` | Mobile Customer | Trang chủ ứng dụng Android Customer đồng bộ danh mục và dịch vụ nổi bật |

---

## 02. Quản lý Hộ gia đình & Thiết bị (`02-household-devices/` — 5 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `02a_web_household_devices.png` | Web Customer | Trang quản lý hộ gia đình & danh sách thiết bị theo địa điểm |
| `02b_web_saved_addresses.png` | Web Customer | Quản lý sổ địa chỉ đã lưu của khách hàng |
| `02c_web_add_device_form.png` | Web Customer | Biểu mẫu thêm mới thiết bị gia đình |
| `02d_web_add_device_saved.png` | Web Customer | Danh sách cập nhật ngay sau khi lưu thiết bị mới (`[QA-DEMO] Máy lạnh Daikin FTKF25 #7790`) |
| `02e_mobile_devices_synced.png` | Mobile Customer | Ứng dụng Mobile hiển thị tức thời thiết bị vừa tạo trên Web (đồng bộ đa nền tảng) |

---

## 03. Vòng đời Đặt dịch vụ: Customer → Organization → Technician (`03-service-booking-lifecycle/` — 12 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `03a_web_customer_booking_form.png` | Web Customer | Biểu mẫu đặt lịch dịch vụ chọn thiết bị, địa chỉ, ngày & khung giờ |
| `03b_web_customer_bookings_list.png` | Web Customer | Danh sách lịch hẹn dịch vụ của khách hàng kèm trạng thái xử lý |
| `03c_web_org_bookings_queue.png` | Web Org | Hàng đợi yêu cầu & lịch hẹn dịch vụ trên cổng Đối tác |
| `03d_web_org_booking_detail.png` | Web Org | Chi tiết hồ sơ `#7C083167` ở trạng thái *Chờ Tổ chức tiếp nhận* |
| `03e_web_org_booking_accepted.png` | Web Org | Đối tác bấm *Tiếp nhận yêu cầu* thành công trên hồ sơ `#7C083167` |
| `03f_mobile_customer_activity_synced.png` | Mobile Customer | Màn hình Hoạt động Mobile đồng bộ tức thời tiến trình `#7C083167` (*Chờ đơn vị điều phối KTV*) |
| `03g_web_tech_dashboard.png` | Web Technician | Bảng điều phối công việc của Kỹ thuật viên trên Web |
| `03h_web_tech_job_detail.png` | Web Technician | Chi tiết công việc `#d57b48ae` kèm thông tin hiện trường và nhật ký thi công |
| `03i_web_tech_schedule.png` | Web Technician | Lịch ca trực tuần của Kỹ thuật viên trên Web |
| `03j_mobile_tech_dashboard.png` | Mobile Technician | Màn hình Điều phối trên ứng dụng Android HomeCare Pro |
| `03k_mobile_tech_schedule.png` | Mobile Technician | Màn hình Ca trực tuần đồng bộ từ Tổ chức trên Android |
| `03l_mobile_tech_history.png` | Mobile Technician | Lịch sử 4 công việc đã hoàn thành và nghiệm thu trên Android |

---

## 04. Thương mại điện tử: Giỏ hàng, COD & VNPAY Sandbox (`04-commerce-cod-vnpay/` — 8 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `04a_web_cart_with_items.png` | Web Customer | Giỏ hàng có sản phẩm, tổng tiền `650.000 đ` và badge số lượng |
| `04b_web_checkout_cod.png` | Web Customer | Màn hình thanh toán chọn phương thức COD |
| `04c_web_order_cod_confirmed.png` | Web Customer | Đơn hàng COD `#fa77bb4a` xác nhận thành công (`325.000 đ`) |
| `04d_web_checkout_vnpay.png` | Web Customer | Màn hình thanh toán chọn cổng trực tuyến VNPAY |
| `04e_vnpay_sandbox_ncb_card.png` | VNPAY Sandbox | Trang thanh toán thực tế `sandbox.vnpayment.vn` điền thẻ NCB thử nghiệm |
| `04f_web_vnpay_order_result.png` | Web Customer | Kết quả điều hướng trả về từ VNPAY Sandbox tới chi tiết đơn hàng `#e4f64276` |
| `04g_web_customer_orders_list.png` | Web Customer | Danh sách đơn hàng thương mại kèm bộ lọc trạng thái |
| `04h_web_org_commerce_orders.png` | Web Org | Màn hình quản lý đơn hàng & sản phẩm thương mại trên Org Portal |

---

## 05. Quản trị Tổ chức & Nền tảng (`05-org-admin-governance/` — 8 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `05a_web_org_dashboard.png` | Web Org | Bảng điều khiển tổng quan hoạt động của Đối tác |
| `05b_web_org_technicians.png` | Web Org | Quản lý đội ngũ kỹ thuật viên và chuyên môn |
| `05c_web_org_services.png` | Web Org | Quản lý danh mục dịch vụ cung cấp của Đối tác |
| `05d_web_admin_dashboard.png` | Web Admin | Bảng điều khiển tổng quan Quản trị viên nền tảng |
| `05e_web_admin_organizations.png` | Web Admin | Kiểm duyệt và quản lý danh sách tổ chức đối tác |
| `05f_web_admin_catalog.png` | Web Admin | Quản lý danh mục chuẩn dịch vụ và sản phẩm |
| `05g_web_admin_reviews.png` | Web Admin | Kiểm duyệt đánh giá khách hàng |
| `05h_web_admin_disputes.png` | Web Admin | Quản lý và xử lý khiếu nại / tranh chấp |

---

## 06. Trợ lý AI Multi-Agent Hybrid — Web & Mobile (`06-ai-assistant-web-mobile/` — 12 ảnh)

| File | Nền tảng | Nội dung minh họa |
|---|---|---|
| `06a_web_ai_welcome_desktop.png` | Web AI | Không gian làm việc AI hiện đại (sidebar lịch sử + 4 gợi ý nhanh + ô nhập nổi) |
| `06b_web_ai_welcome_responsive.png` | Web AI Mobile | Giao diện AI responsive trên di động |
| `06c_web_ai_safety_escalation_turn1.png` | Web AI | Lượt 1 (SSE realtime): Cảnh báo an toàn nghiêm trọng khi thiết bị có mùi khét / tia lửa |
| `06d_web_ai_nearby_services_turn2.png` | Web AI | Lượt 2 (cùng hội thoại `#ff21cbe1`): Chuyển ngữ cảnh mượt sang tìm dịch vụ gần chỗ tôi kèm thẻ tương tác |
| `06e_web_ai_expandable_composer.png` | Web AI | Ô nhập câu hỏi tự động mở rộng chiều cao nhiều dòng (`132px`) khi nhập mô tả dài |
| `06f_web_ai_inline_service_detail.png` | Web AI | Mở rộng xem chi tiết gói dịch vụ trực tiếp trong luồng hội thoại |
| `06g_web_ai_inline_booking_form.png` | Web AI | Biểu mẫu đặt lịch trực tiếp ngay trong khung chat (Inline Conversational UI) |
| `06h_mobile_ai_welcome.png` | Mobile AI | Màn hình khởi đầu Trợ lý HomeCare AI trên Android |
| `06i_mobile_ai_grounded_reply.png` | Mobile AI | Phản hồi tư vấn dịch vụ vệ sinh máy lạnh có dữ liệu xác thực và nhãn tiếng Việt chuẩn |
| `06j_mobile_ai_service_cards.png` | Mobile AI | Thẻ dịch vụ tương tác kèm giá, đánh giá và nút *Đặt lịch ngay* / *Xem chi tiết* |
| `06k_mobile_ai_history.png` | Mobile AI | Lịch sử các cuộc trò chuyện AI đồng bộ giữa Web và Mobile |
| `06l_mobile_ai_cross_platform_sync.png` | Mobile AI | Mở lại chính cuộc trò chuyện `#ff21cbe1` vừa tạo trên Web ngay trên ứng dụng Android |

---

## Kiểm thử AI theo góc nhìn người dùng thực tế (`docs/QA/results/ai_user_audit_2026-12-27.json`)
- **6 lượt liên tiếp trong cùng 1 cuộc trò chuyện** (`Thiết bị` → `Cảnh báo cháy nổ` → `Dịch vụ gần chỗ tôi` → `Đơn hàng` → `Lịch hẹn` → `Tra cứu mã lỗi Daikin FTKZ U4`): **6/6 `COMPLETED`**, không chạm `UsageLimitExceeded`, ngữ cảnh chuyển mạch chính xác.
- **Lọc giá dưới 300k**: `COMPLETED`, trả đúng 6 thẻ dịch vụ có giá `250.000 đ`.
- **Cải thiện đã áp dụng sau kiểm thử**:
  1. Việt hóa toàn bộ enum trong `outputs.py` (`AIR_CONDITIONER` → `Máy lạnh`, `UNPAID` → `Chưa thanh toán`, `CONFIRMED` → `Đã xác nhận`, `REQUESTED` → `Chờ tiếp nhận`, `NO_FEE` → `Miễn phí khảo sát`).
  2. Bổ sung hướng dẫn `abstention` cho yêu cầu ngoài phạm vi HomeCare.
  3. Cắt/nén lịch sử còn tối đa 8 lượt gần nhất (bỏ JSON thô của tool cũ) + fallback thân thiện kèm nút **Tạo chat mới** khi chạm giới hạn token.
