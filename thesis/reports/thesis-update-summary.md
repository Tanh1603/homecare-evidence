# Tổng hợp cập nhật báo cáo khóa luận (`HomeCare-KLTN-Hieu-Chinh.docx`)

## 1. Sơ đồ kiến trúc và tuần tự đã làm mới / bổ sung

| Hình trong báo cáo | Tệp nguồn (`diagrams/`) | Nội dung chính |
|---|---|---|
| **Hình 2.2** | `fig2_2_ai_hybrid_orchestration.png` | Kiến trúc Hybrid Structured Intent Orchestration 5 tầng của HomeCare AI Agent |
| **Hình 3.5** | `fig3_5_booking_state_machine.png` | Máy trạng thái 12 `BookingStatus` và 6 `AssignmentStatus` bám sát `booking-service` |
| **Hình 3.6** | `fig3_6_checkout_cod_vnpay_seq.png` | Biểu đồ tuần tự Checkout COD & VNPAY Sandbox IPN kèm quy tắc `Idempotency` và khóa phiên bản giỏ hàng |
| **Hình 3.7** | `fig3_7_ai_worker_sse_handoff.png` | Luồng xử lý bất đồng bộ AI Worker, truyền dòng SSE và bước xác nhận người dùng (Human-in-the-loop) trên Web/Android |
| **Hình 3.8 (mới)** | `fig3_8_availability_redis_cache.png` | Kiến trúc kiểm tra lịch trống thực `/api/v1/services/{serviceId}/availability` kết hợp bộ nhớ đệm Redis TTL 20s và gRPC |
| **Hình 6.1 (mới)** | `fig6_1_future_ai_architecture.png` | Kiến trúc mở rộng AI tương lai ở Chương 6 (tách bạch rõ với phạm vi 21 công cụ chỉ đọc hiện tại) |

## 2. Ảnh giao diện thực tế (Chương 4 & Phụ lục C)

Tất cả ảnh Web đều được chụp ở bản dựng sạch (không biểu tượng Next.js Dev Tools, `0` raw enum tiếng Anh, `0` timestamp ISO thô, `19/19` ảnh vượt kiểm định sạch tự động trong `reports/e2e-verification-report.json`):

| Hình trong báo cáo | Tệp ảnh nguồn (`screenshots/`) | Vai trò / Luồng |
|---|---|---|
| **Hình 4.4b / 4.4c / 4.4d** | `android/android_fig4_4b_ai_grounded_live.png`, `android_fig4_4c_ai_service_cards.png`, `android_fig4_4d_native_booking_live.png` | Customer Android — Tra cứu AI & đặt lịch |
| **Hình 4.10** | `desktop/H4-01_service_booking_desktop.png` | Customer Web — Biểu mẫu đặt lịch & kiểm tra lịch trống thực |
| **Hình 4.13** | `desktop/H4-04a_cart_installation_qty1.png`, `desktop/H4-04b_cart_installation_qty2.png` | Customer Web — Quy tắc chọn lắp đặt khi `qty=1` và tự khóa khi `qty=2` |
| **Hình 4.14** | `desktop/H4-04c_checkout_cod_vnpay.png`, `desktop/H4-04e_j11_vnpay_linked_booking.png` | Customer Web — Thanh toán VNPAY Sandbox (`9.240.000 đ`) & đơn hàng liên kết lịch lắp đặt `J11` (`#2c19417b`) |
| **Hình 4.16a / 4.16b / 4.16c** | `android/android_fig4_4c_ai_service_cards.png`, `android_fig4_4d_native_booking_live.png`, `android_fig4_16c_ai_maintenance.png` | Customer Android — Thẻ dịch vụ, xác nhận nội tuyến & lịch bảo trì |
| **Hình 4.17** | `desktop/H4-07_ai_assisted_interaction_web.png` | Customer Web — Giao diện hội thoại AI ba tầng & thẻ dịch vụ xác minh lịch trống |
| **Hình 4.21 (mới)** | `desktop/H4-02c_org_quotation_create.png` | Organization Web — Ngăn lập báo giá trực tuyến theo hạng mục & thời hạn hiệu lực |
| **Phụ lục C (Responsive 390×844)** | `responsive/AppendixC_responsive_390x844_{customer,org,tech,admin}.png` | Đủ 4 vai trò trên khung nhìn di động `390×844` |

## 3. Hiệu chỉnh nội dung & số liệu kiểm chứng

- **Bảng 5.6 (R4 — Không có gói phù hợp):** Đã đo trực tiếp trên môi trường sống (`status = COMPLETED`, `e2eMs = 6.692 ms`) thay thế phần còn trống.
- **Danh mục chữ viết tắt (`TBL[0]`):** Đã loại bỏ 8 từ viết tắt không xuất hiện trong thân bài (`CAGR`, `CNTT`, `ESPR`, `MDP`, `OEM`, `OTLP`, `PII`, `UDF`).
- **Dọn chuỗi nội bộ & ngày test cứng:** Loại bỏ toàn bộ nhãn nội bộ (`Track A/B`, `GEMINI-06`, `gemini-3.5`, `SQA-J002`, `VERCEL + AKS E2E`) và các mốc ngày chạy test không cần thiết.
- **Kiểm định tệp `.docx` cuối cùng:**
  - `ZIP_VALID = True`, `XML_VALID = True`
  - `MEDIA_COUNT = 65`, `MISSING_MEDIA = 0`
  - `FORBIDDEN_HITS = 0`
  - Đồng bộ đầy đủ `DANH MỤC HÌNH` cho `Hình 3.8`, `Hình 4.14`, `Hình 4.21` và `Hình 6.1`.
