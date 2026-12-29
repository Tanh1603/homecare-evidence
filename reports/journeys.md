# Báo cáo đối chiếu hành trình nghiệp vụ J01–J20

> **Quy ước trạng thái:** `PASS` khi các điều kiện bắt buộc đã được xác minh trực tiếp; `PARTIAL` khi có bằng chứng một phần nhưng thiếu bước/log đối chiếu; `BLOCKED` khi bị chặn bởi hạ tầng bên ngoài (ví dụ IPN VNPAY Sandbox); `NOT_RUN` khi chưa thực thi trên môi trường TEST cô lập. Không cộng gộp J01–J20 với QA56 hay unit test thành một tỷ lệ chung.

| Mã | Mô tả hành trình | Trạng thái | Bằng chứng chính | Lý do / Khoảng trống | Điều kiện chạy lại |
|---|---|---|---|---|---|
| **J01** | Guest xem dịch vụ Web/Android, bị chặn đăng nhập khi đặt, đặt gói cố định không gắn thiết bị | **PASS** | j01-01..05 (Web+Android Guest & Login Gate) + API live: `GET /services=200`, `GET /products=200`, `GET /bookings=401`, `POST /cart/items=401`, `GET /technician/jobs=401` | Đạt: Guest chỉ đọc công khai, bị chặn thao tác ghi và không có Guest Technician | — |
| **J02** | Đặt lịch gắn thiết bị thuộc hộ gia đình, đồng bộ sang thiết bị thứ hai | **PASS** | j02-01..08 (Web thêm thiết bị + đặt lịch #7C083167, Android đồng bộ tức thời) | Đạt: thiết bị, địa chỉ, khung giờ và mã #7C083167 hiển thị nhất quán hai nền tảng | — |
| **J03** | Khách gửi yêu cầu khảo sát, tổ chức báo giá, khách duyệt đúng phiên bản | **BLOCKED** | Ảnh cũ flows/02/2b_* (đã chuyển về j03-2b-*) | Thiếu ảnh chụp mới cho bước duyệt phiên bản báo giá và kiểm tra lịch liên kết | Chạy lại trên TEST cô lập để lấy cặp ảnh Org gửi báo giá + Customer duyệt đúng version |
| **J04** | Từ chối báo giá không tự tạo ca thi công | **NOT_RUN** | Chưa có ảnh mới | Chưa chạy nhánh từ chối báo giá riêng biệt | Tạo yêu cầu khảo sát mới trên TEST cô lập và từ chối |
| **J05** | Điều phối KTV, nhận ca, đến nơi, ghi tiến độ, tải ảnh, gửi nghiệm thu | **PASS** | j05-01..06 (#1D227F), j05-07..10 (#7C083167, #D57B48AE) | Đạt: Org điều phối thành công, Android KTV nhận lệnh, cập nhật tiến độ và gửi bàn giao | — |
| **J06** | Đề xuất linh kiện phát sinh, kiểm tra tổng phí trước/sau duyệt & nhánh từ chối | **NOT_RUN** | Chưa có ảnh riêng | Chưa chạy riêng nhánh từ chối linh kiện phát sinh | Tạo ca thi công trên TEST cô lập, thử cả duyệt và từ chối |
| **J07** | Khách yêu cầu làm lại, KTV gửi lại, khách nghiệm thu & đánh giá (chặn trùng) | **PARTIAL** | Ảnh cũ flows/02/2d_* (đã chuyển về j07-2d-*) | Có ảnh yêu cầu sửa lại & nghiệm thu cũ, thiếu bằng chứng chặn đánh giá trùng từ API | Chạy lại trên TEST cô lập, gửi POST /reviews lần 2 xác nhận bị từ chối |
| **J08** | Đổi lịch giải phóng ca cũ & hủy lịch khác đối chiếu hai phía | **NOT_RUN** | Chưa có ảnh mới | Chưa chạy cặp hai lịch riêng trên môi trường TEST cô lập | Tạo 2 lịch riêng: 1 lịch reschedule, 1 lịch cancel và đối chiếu Org + Customer |
| **J09** | Thêm giỏ Web, kiểm tra Android, tạo đơn COD (không đồng nhất với đã trả tiền) | **PASS** | j09-01..05 (#FA77BB4A, trạng thái CONFIRMED / UNPAID) | Đạt: hiển thị rõ phương thức COD, trạng thái Chưa thanh toán, tổng tiền khớp | — |
| **J10** | Thanh toán VNPAY Sandbox, đối chiếu mã đơn, số tiền, IPN hợp lệ & idempotency | **PARTIAL (ngrok IPN thông tuyến; chờ 1 giao dịch Sandbox mới có IPN)** | j10-01..03 (#E4F64276) + probe live `https://quantal-namely-lulu.ngrok-free.dev/api/v1/payments/vnpay/ipn` trả `200 {"RspCode":"97","Message":"Invalid Checksum"}` + 4 đơn `VNPAY/PAID` trong DB | Route IPN qua ngrok đã tới `commerce-service` và từ chối chữ ký sai đúng chuẩn; idempotency IPN đã pass trong CI `homecare-api#65`. Chưa thực hiện thêm 1 giao dịch thẻ NCB hoàn chỉnh qua ngrok trong phiên này | Chạy 1 đơn mới qua UI Web/Android với callback ngrok và lưu log IPN `RspCode=00` |
| **J11** | Mua kèm lắp đặt (1 thiết bị, đúng danh mục, khóa COD, chặn >=2 thiết bị) | **PASS (phần P0.2 chọn dịch vụ & khóa COD) / BLOCKED (nghiệm thu + bảo hành sau IPN)** | j11-01..04 (Web lọc category fail-closed, chặn >=2, khóa COD) + ảnh cũ 4c_* | P0.2 đã xác minh live trên k3d (AC=2, WATER_PURIFIER=0) và Web; bước sau thanh toán VNPAY Sandbox bị chặn bởi IPN local | Hoàn tất sau khi mở được callback IPN Sandbox |
| **J12** | Yêu cầu trả hàng, duyệt, nhận hàng và đối soát hoàn tiền | **PASS** | j12-01..02 (Org xét duyệt & xử lý) + ảnh cũ 4d_* | Đạt: hai trạng thái chờ xử lý và đã xử lý tách biệt, không trùng ảnh | — |
| **J13** | Yêu cầu bảo hành từ hồ sơ thiết bị còn hạn và nhánh hết hạn | **PARTIAL** | Ảnh cũ flows/03/3b_* (đã chuyển về j13-3b-*) | Có hồ sơ chăm sóc & bảo hành cũ, thiếu ca kiểm tra riêng nhánh hết hạn bảo hành | Chạy lại trên TEST cô lập với 1 thiết bị còn hạn và 1 thiết bị hết hạn |
| **J14** | Khách tạo khiếu nại sau dịch vụ, tổ chức nhận đúng hồ sơ và hạn phản hồi | **PARTIAL** | Ảnh cũ flows/05/5c_01..02 (đã chuyển về j15-5c-*) | Có ảnh khách mở tranh chấp, thiếu ảnh riêng màn hình Org nhận hồ sơ kèm hạn phản hồi | Chụp bổ sung phía Org Portal cho đúng hồ sơ tranh chấp J14 |
| **J15** | Admin xem hai phía, ra quyết định tranh chấp J14, khách & tổ chức thấy kết quả | **PASS** | j15-01 (Admin disputes queue) + ảnh cũ 5c_03..05 | Đạt: có hàng chờ Admin, bằng chứng quyết định đã lưu và kết quả phía khách | — |
| **J16** | Hỏi AI lịch bảo trì, chọn đúng thiết bị, xác nhận trên app và đọc lại lịch | **PASS** | j16-01 (Android AI Maintenance Plan) + ảnh cũ 6d_* | Đạt: AI bắt buộc gọi tool khi chọn thiết bị và tạo đúng đề xuất kế hoạch bảo trì | — |
| **J17** | KTV từ chối/đổi ca, tổ chức điều phối người khác không trùng ca | **NOT_RUN** | Chưa có ảnh riêng | Chưa chạy kịch bản từ chối/đổi ca trên TEST cô lập | Tạo ca trên TEST cô lập, KTV-1 từ chối, Org chuyển sang KTV-2 |
| **J18** | Nhánh khách vắng mặt (no-show) đúng chính sách nghiệp vụ | **NOT_RUN** | Chưa có ảnh riêng | Chưa chạy kịch bản vắng mặt đúng chính sách | Chạy trên TEST cô lập không chỉnh đồng hồ hệ thống chung |
| **J19** | Tổ chức thiếu chứng chỉ bị chặn công khai dịch vụ; sau duyệt tìm được & đối chiếu lịch | **PASS** | j19-01..04 + ảnh cũ 1a..1c | Đạt: quản lý tổ chức, KTV, lịch tuần đồng bộ Android và danh sách dịch vụ | — |
| **J20** | Đồng bộ giỏ hàng hai chiều Web ↔ Android, optimistic lock 409, thông báo & badge | **PASS (API 409 + CI)** | j09-01, ai-09 + API live `PATCH /cart/items/{id}` với `expectedVersion=999999` (current=21) trả **`409 CART_VERSION_CONFLICT`** + CI `api#65`/`web#36`/`mobile#39` PASS | Đạt kiểm chứng backend optimistic lock `409` và tự động hóa đồng bộ; nên bổ sung 1 cặp ảnh chụp song song Web + Android sau reload khi hoàn thiện bản Word | Chụp bổ sung cặp ảnh song song nếu cần minh họa trực quan thêm |

## Tổng hợp số lượng hành trình (20 mã J01–J20)

- **PASS:** 9 (`J01`, `J02`, `J05`, `J09`, `J12`, `J15`, `J16`, `J19`, `J20`)
- **PARTIAL:** 4 (`J07`, `J10`, `J13`, `J14`)
- **BLOCKED:** 2 (`J03`, `J11` — riêng `J11` phần lọc danh mục P0.2 & khóa COD đã đạt live, chờ bước sau IPN mới)
- **NOT_RUN:** 5 (`J04`, `J06`, `J08`, `J17`, `J18`)

> Tổng cộng: **9 + 4 + 2 + 5 = 20/20** hành trình.

## Khuyến nghị ảnh thay thế trong bản Word khóa luận

- **Hình 4.5 (Hạ tầng K8s & Grafana):** dùng `screenshots/operations/ops-01..05-*.png` (số liệu thực tế trên `k3d-homecare`, không dùng số liệu Compose).
- **Hình 4.19–4.22 (Điều phối & thi công):** thay bằng `screenshots/web-desktop/organization/j05-01..03-*.png` và `screenshots/android/technician/j05-04..06-*.png`.
- **Hình 4.29–4.30 (COD & VNPAY):** kiểm tra che thông tin thẻ trên `screenshots/web-desktop/customer/j10-02-vnpay-sandbox-page-web.png` trước khi chèn; bổ sung ghi chú IPN Sandbox.
- **Hình 4.35 (Hoàn trả):** thay bằng `screenshots/web-desktop/organization/j12-01..02-*.png` (2 trạng thái tách biệt).
- **Hình 4.45–4.47 (AI đặt lịch & bảo trì):** dùng `screenshots/web-desktop/customer/ai-08..09-*.png` và `screenshots/android/customer/j16-01-ai-maintenance-plan-android.png`.
- **Hình 4.54–4.56 (Mua kèm lắp đặt P0.2):** thay thế ảnh dài `1440×1521` cũ bằng `screenshots/web-desktop/customer/j11-01..04-*.png`.
