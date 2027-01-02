# HomeCare · Gói Tài Liệu & Minh Chứng Khóa Luận (`thesis/`)

Thư mục này tập hợp trọn bộ báo cáo khóa luận đã hiệu chỉnh hoàn thiện, các sơ đồ kiến trúc độ phân giải cao, bộ ảnh chụp giao diện thực tế (Web Desktop `1440×900`, Web Responsive `390×844`, Android) và báo cáo kiểm thử E2E bằng dữ liệu thật.

## Cấu trúc thư mục

```text
docs/QA/thesis-figures/thesis/
├── HomeCare-KLTN-Hieu-Chinh.docx         # Báo cáo khóa luận bản hoàn chỉnh (65 media, 0 lỗi XML/ZIP)
├── README.md                             # Tài liệu mục lục này
├── reports/
│   ├── thesis-update-summary.md          # Tổng hợp chi tiết các mục đã cập nhật & bảng ánh xạ hình
│   └── e2e-verification-report.json      # Báo cáo Playwright E2E thật kèm mã đơn/lịch hẹn truy vết
├── diagrams/                             # 6 sơ đồ kiến trúc & tuần tự độ phân giải cao
│   ├── fig2_2_ai_hybrid_orchestration.png
│   ├── fig3_5_booking_state_machine.png
│   ├── fig3_6_checkout_cod_vnpay_seq.png
│   ├── fig3_7_ai_worker_sse_handoff.png
│   ├── fig3_8_availability_redis_cache.png
│   └── fig6_1_future_ai_architecture.png
└── screenshots/
    ├── desktop/                          # Ảnh giao diện Web 1440×900 (4 vai trò + J11 VNPAY + AI)
    ├── responsive/                       # Ảnh giao diện Web Responsive 390×844 (Phụ lục C)
    └── android/                          # Ảnh giao diện ứng dụng Android (AI & Đặt lịch)
```

## Truy vết thực thể E2E đã kiểm chứng trên môi trường sống

| Luồng nghiệp vụ | Thực thể / Mã truy vết | Trạng thái đã xác minh | Ảnh minh chứng chính |
|---|---|---|---|
| **Đặt lịch sau duyệt báo giá (Flow 1 & 3)** | Booking `c4b56ed5-ac18-4b05-8ea1-4f336aeb807d` | `REQUESTED` | `screenshots/desktop/H4-01c_booking_created_requested.png` |
| **Lập báo giá trực tuyến (Flow 3)** | ServiceRequest `c4e3305c-3d25-461a-bfc9-28afacb2103a` | Drawer `Phát hành báo giá` | `screenshots/desktop/H4-02c_org_quotation_create.png` |
| **Thương mại VNPAY Sandbox + Lắp đặt (J11)** | Order `ee59b25e-2b5d-4e3b-8573-f6812ebc2b20` · Giao dịch `VNP15786987` (`9.240.000 đ`) | `DELIVERED` · `PAID` · `BOOKED` | `screenshots/desktop/H4-04e_j11_vnpay_linked_booking.png` |
| **Lịch lắp đặt liên kết từ đơn J11** | Installation Booking `2c19417b-7803-474e-8eed-2a694374df51` | Gắn `installBookingId` trên đơn | `screenshots/desktop/H4-04e_j11_vnpay_linked_booking.png` |
| **AI Agent ba tầng + Xác minh lịch trống** | Live `/availability` + 21 công cụ chỉ đọc + Handoff xác nhận | `COMPLETED` · R4 = `6.692 ms` | `screenshots/desktop/H4-07_ai_assisted_interaction_web.png` |

## Lưu ý khi mở báo cáo Word

Khi mở `HomeCare-KLTN-Hieu-Chinh.docx` trên Microsoft Word, nhấn `Ctrl + A` rồi nhấn `F9` (*Update Entire Table*) để Word cập nhật lại số trang thực tế cho `MỤC LỤC` và `DANH MỤC HÌNH` (bao gồm `Hình 3.8`, `Hình 4.21` và `Hình 6.1`).
