# Chụp lại minh chứng sau cập nhật UI và Kubernetes

Giao cho agent chạy Web, Android và cụm TEST. Đọc [CAPTURE](CAPTURE.md) và [danh sách cũ](report-selected/FLOW-4.9.md) trước. Số hình dưới đây theo HomeCare-KLTN-K8s, ưu tiên tên luồng khi số hình thay đổi. Mọi mục đang chờ kiểm tra.

Mốc develop đối chiếu API 97402f2, Android d766666, Web c63bcb6. Ghi SHA thực tế của bản chạy. Nếu khác mốc, kiểm tra thay đổi màn hình trước khi chọn ảnh. Không lấy ảnh cũ đổi tên thành ảnh mới.

## P0 · Ảnh dùng trong phần trình bày

| Hình và phiếu | Chuỗi cần chụp | Cách kiểm tra |
|---|---|---|
| 4.48–51, CAP-01/02 | Guest tìm sản phẩm trên Web và Android Customer, mở chi tiết, bấm thêm giỏ | Hiện đăng nhập trước thao tác ghi. Không có Guest Technician |
| 4.14–18 | Khách đặt giá cố định không chọn thiết bị, kiểm tra slot, xác nhận, xem mã. Luồng khác chụp phí khảo sát, tổ chức báo giá, khách duyệt | Tách hai giao dịch. Ghi phí và trạng thái trước và sau |
| 4.19–22, 4.57–58, CAP-03/04 | Web tổ chức phân công, Android Technician nhận ca, tải ảnh, gửi nghiệm thu, Customer xác nhận. Chụp thêm chi tiết ca Web | Cùng mã lịch. Không dùng danh sách thay ảnh kết quả |
| 4.54–56, 4.29–33, CAP-06/15 | Thêm sản phẩm Web và chụp số trên biểu tượng giỏ. Android kéo làm mới, đổi số lượng rồi đối chiếu Web. Tách đơn COD và đơn có lắp đặt | Cùng tài khoản, sản phẩm, số lượng. Chụp phí, địa chỉ, đồng ý và COD bị khóa khi có lắp đặt. Chỉ Sandbox |
| 4.39–47, CAP-05/16 | Android gửi ảnh thử nghiệm, hỏi chi phí, chụp cảnh báo và lượt hỏi tiếp. Web và Android mở chi tiết trong chat, gõ “OK”, chụp form trước xác nhận và thẻ kết quả sau xác nhận. Chụp nhắc bảo trì riêng | Chưa có đơn trước khi xác nhận. Mã trên thẻ khớp lịch. Thử lại khi tải lỗi, kiểm tra số lần upload qua log đã lọc. Không suy luận AI xem đủ ba ảnh từ thumbnail |
| Bổ sung đa nền tảng | Customer và Technician mở thông báo chưa đọc rồi quay lại danh sách, mở lại ứng dụng | Badge và trạng thái đọc khớp. Nếu đo độ trễ, lưu video hoặc timestamp riêng |
| 4.5, KT-01, CAP-14 | Chụp Ingress, Gateway, EndpointSlice, HPA trước tải, lúc tải và sau tải. Ghép cùng khung giờ Grafana | Phân biệt số replica mong muốn và sẵn sàng. Không dùng Compose thay cho Kubernetes |

Kiểm tra đúng context được phép trước khi đọc cụm. Chỉ lấy tên tài nguyên, số replica, thời gian và chỉ số cần thiết. Che địa chỉ riêng.

~~~sh
kubectl config current-context
kubectl -n homecare get ingress,svc,deploy,hpa
kubectl -n homecare get endpointslice -l kubernetes.io/service-name=gateway-service
kubectl -n homecare top pods
~~~

## P1 · Phụ lục và đối chiếu

Rà 4.6–13 duyệt tổ chức và cấu hình gói, 4.23–28 hồ sơ thiết bị, lịch sử và kho, 4.34–38 hoàn trả, đánh giá, tranh chấp, 4.52–53 thiết bị. Chụp lại nơi UI thay đổi hoặc thiếu trạng thái kết thúc. CAP-08–12 chỉ cho responsive. CAP-13 lấy kết quả đúng lần chạy, giữ nguyên FAIL và BLOCKED.

## Bàn giao

- Dùng TEST cô lập với dữ liệu demo. Không seed lại, không thanh toán hoặc gửi thông báo thật. Thiếu quyền, APK hoặc dữ liệu thì ghi BLOCKED cùng nguyên nhân.
- PNG riêng từng bước trong thư mục đúng vai trò và luồng. 01-web-desktop 1440×900, 02-android-native ưu tiên 1080×2400 ghi kích thước thật, 03-web-responsive 390×844 DPR 1. Web chụp viewport 100%, không fullPage. Không ghép ảnh dài. Chờ tải xong, đóng bàn phím khi không cần.
- Giữ bản gốc. Tên mới gồm mã luồng, bước, nền tảng và SHA. Ẩn token, email, địa chỉ, điện thoại, ảnh riêng và mã thanh toán. Dùng bí danh nhất quán cho giao dịch.
- Tạo bảng đối chiếu trong PR ảnh gồm số hình, phiếu, ảnh cũ, ảnh mới, SHA, môi trường, thời điểm, vai trò, mã demo, trạng thái và lý do. Chỉ chọn một ảnh rõ nhất cho mỗi trạng thái. Ghi KEEP khi đối chiếu thấy UI y nguyên, RETAKE khi cần chụp, DONE sau khi kiểm ảnh, BLOCKED khi chưa làm được. Không tự merge.
