# HomeCare 4.9 — Danh sách 40 ảnh tiêu biểu cho Báo cáo KLTN

> **Nguyên tắc trình bày đã áp dụng:**
> - **Web Portal:** giữ 1 ảnh rộng toàn vùng nội dung (hoặc cắt vùng bảng nghiệp vụ chính).
> - **Mobile:** ghép ngang 2–3 ảnh gốc đánh dấu `(a)`, `(b)`, `(c)`.
> - **AI Agent:** tách rõ câu hỏi, phản hồi có dẫn chứng, thẻ hành động/dịch vụ và màn Native Handoff.
> - **23 ảnh cũ** tại `docs/QA/thesis-figures/` được giữ nguyên; chưa ghép ảnh và chưa chỉnh sửa file `.docx`.

---

## 4.9.1 — Khởi tạo và vận hành tổ chức (11 ảnh — Web + Mobile)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.1a** | `01/1a_01_Org.png` | Web Org | Biểu mẫu đăng ký hồ sơ tổ chức đối tác kèm tải lên tài liệu chứng minh pháp lý. |
| **Hình 4.9.1b** | `01/1a_03_Admin.png` | Web Admin | Danh sách tổ chức trên Admin Portal hiển thị hồ sơ mới ở trạng thái *Chờ duyệt* kèm nút phê duyệt. |
| **Hình 4.9.1c** | `01/1a_04_Admin.png` | Web Admin | Kết quả sau khi Quản trị viên phê duyệt hồ sơ tổ chức (*Đã duyệt*). |
| **Hình 4.9.1d** | `01/1a_05_Org.png` | Web Org | Không gian làm việc Org Portal của tổ chức mới sau khi được kích hoạt (mô hình đa thuê bao). |
| **Hình 4.9.1e** | `01/1b_01_Org.png` | Web Org | Biểu mẫu thêm kỹ thuật viên mới vào đội ngũ trực thuộc tổ chức. |
| **Hình 4.9.1f** | `01/1b_02_Org.png` | Web Org | Lưới lịch làm việc tuần tập trung hiển thị danh sách KTV, chuyên môn và trạng thái ca trực. |
| **Hình 4.9.1g** | `01/1b_04_Org.png` | Web Org | Ngăn cấu hình chi tiết khung giờ làm việc và các ca trống theo ngày của kỹ thuật viên. |
| **Hình 4.9.1h** | `01/1c_01_Org.png` | Web Org | Biểu mẫu tạo gói dịch vụ mới lấy danh sách danh mục động từ Admin API. |
| **Hình 4.9.1i** | `01/1c_02_Org.png` | Web Org | Thiết lập gói dịch vụ giá cố định (`FIXED`) với đơn giá niêm yết và thời lượng dự kiến. |
| **Hình 4.9.1j** | `01/1c_03_Org.png` | Web Org | Thiết lập gói dịch vụ yêu cầu báo giá (`QUOTE_REQUIRED`) kèm thông tin khảo sát. |
| **Hình 4.9.1k** | `01/1c_05_Org.png` | Web Org | Bảng quản lý danh mục dịch vụ, chứng chỉ năng lực và trạng thái công khai của tổ chức. |

---

## 4.9.2 — Đặt dịch vụ và thực hiện công việc (9 ảnh — ghép thành 3 cụm Mobile + 3 ảnh Web)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.2a (a)** | `01/1c_06_Customer.png` | Mobile Customer | Màn hình Trang chủ Customer hiển thị danh mục dịch vụ và các gói dịch vụ nổi bật từ tổ chức. |
| **Hình 4.9.2a (b)** | `02/2a_02_Customer.png` | Mobile Customer | Màn hình đặt lịch dịch vụ giá cố định (`FIXED`) kèm thông tin gói và giá niêm yết. |
| **Hình 4.9.2a (c)** | `02/2a_06_Customer.png` | Mobile Customer | Danh sách hoạt động theo dõi trạng thái các đơn đặt lịch của khách hàng. |
| **Hình 4.9.2b** | `02/2b_04_Org.png` | Web Org | Màn hình Vận hành dịch vụ tiếp nhận các yêu cầu và đơn hàng dịch vụ từ khách hàng. |
| **Hình 4.9.2c** | `02/2b_06_Org.png` | Web Org | Theo dõi danh sách và trạng thái các ca dịch vụ / báo giá trên Org Portal. |
| **Hình 4.9.2d** | `02/2c_01_Org.png` | Web Org | Bảng điều phối công việc giúp tổ chức phân công kỹ thuật viên theo lịch trống. |
| **Hình 4.9.2e (a)** | `02/2c_04_Tech.png` | Mobile Tech | Màn hình Điều phối trên ứng dụng Kỹ thuật viên hiển thị số ca chờ xử lý và công việc tiếp theo. |
| **Hình 4.9.2e (b)** | `01/1b_06_Tech.png` | Mobile Tech | Màn hình Ca trực hiển thị lịch làm việc đã đồng bộ từ Org Portal. |
| **Hình 4.9.2e (c)** | `02/2c_08_Tech.png` | Mobile Tech | Màn hình Lịch sử công việc trên ứng dụng KTV hiển thị các đơn đã hoàn thành và nghiệm thu. |

---

## 4.9.3 — Quản lý vòng đời thiết bị (5 ảnh — ghép thành 2 cụm Mobile)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.3a (a)** | `03/3a_01_Customer.png` | Mobile Customer | Màn hình Thiết bị gia đình phân theo hộ gia đình và trạng thái sử dụng. |
| **Hình 4.9.3a (b)** | `03/3a_04_Customer.png` | Mobile Customer | Chi tiết hồ sơ thiết bị gồm thông số nhận diện, số serial và trạng thái vòng đời. |
| **Hình 4.9.3b (a)** | `03/3b_02_Customer.png` | Mobile Customer | Lịch sử chăm sóc (Care Record) ghi nhận các lần bảo dưỡng và sửa chữa của thiết bị. |
| **Hình 4.9.3b (b)** | `03/3b_04_Customer.png` | Mobile Customer | Thông tin nguồn bảo hành và thời hạn bảo hành điện tử của thiết bị. |
| **Hình 4.9.3b (c)** | `03/3c_03_Customer.png` | Mobile Customer | Lịch bảo trì định kỳ đã lưu và trạng thái nhắc nhở trên hồ sơ thiết bị. |

---

## 4.9.4 — Thương mại bổ trợ và đơn hàng (5 ảnh — Web + Mobile)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.4a** | `04/4a_01_Org.png` | Web Org | Màn hình Thương mại & Linh kiện quản lý sản phẩm và đơn hàng trên Org Portal. |
| **Hình 4.9.4b** | `04/4d_01_Org.png` | Web Org | Danh sách đơn hàng thương mại theo trạng thái xử lý và giao nhận. |
| **Hình 4.9.4c** | `04/4d_06_Org.png` | Web Org | Ngăn chi tiết đơn hàng hiển thị thông tin giao hàng, thanh toán và thao tác xử lý. |
| **Hình 4.9.4d (a)** | `04/4a_04_Customer.png` | Mobile Customer | Khu vực Sản phẩm & linh kiện hiển thị trên ứng dụng Khách hàng. |
| **Hình 4.9.4d (b)** | `04/4b_01_Customer.png` | Mobile Customer | Màn hình chi tiết sản phẩm thương mại kèm giá bán và tùy chọn đặt mua. |

---

## 4.9.5 — Quản trị nền tảng (5 ảnh — Web Admin)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.5a** | `05/5a_01_Admin.png` | Web Admin | Bảng quản lý danh mục dịch vụ và sản phẩm trên toàn hệ thống (16 danh mục hoạt động). |
| **Hình 4.9.5b** | `05/5b_01_Admin.png` | Web Admin | Bảng giám sát danh sách tổ chức đối tác theo trạng thái phê duyệt. |
| **Hình 4.9.5c** | `05/5b_02_Admin.png` | Web Admin | Hồ sơ chi tiết tổ chức đối tác phục vụ giám sát và kiểm tra tuân thủ. |
| **Hình 4.9.5d** | `05/5b_03_Admin.png` | Web Admin | Màn hình kiểm duyệt đánh giá khách hàng trên Admin Portal. |
| **Hình 4.9.5e** | `05/5c_03_Admin.png` | Web Admin | Màn hình quản lý và xử lý tranh chấp / SLA trên Admin Portal. |

---

## 4.9.6 — Trợ lý AI Multi-Agent Hybrid (5 ảnh tiêu biểu — ghép thành 2 cụm Mobile)

| Hình đề xuất | File nguồn trong `docs/QA/thesis-figures/flows/` | Nền tảng | Chú thích đề xuất cho báo cáo |
|---|---|---|---|
| **Hình 4.9.6a (a)** | `06/6a_01_AI.png` | Mobile AI | Trợ lý AI tra cứu danh sách 8 thiết bị và thời hạn bảo hành thực tế từ dữ liệu hệ thống (Grounded Answer). |
| **Hình 4.9.6a (b)** | `06/6a_04_AI.png` | Mobile AI | Trợ lý AI tra cứu chi tiết lịch hẹn gần nhất kèm thẻ điều hướng *Xem chi tiết lịch hẹn*. |
| **Hình 4.9.6b (a)** | `06/6b_03_AI.png` | Mobile AI | Tư vấn và đề xuất các gói dịch vụ vệ sinh máy lạnh kèm đánh giá đơn vị và nút *Đặt lịch ngay*. |
| **Hình 4.9.6b (b)** | `06/6c_02_Customer.png` | Mobile Customer | Luồng **Native Handoff**: bấm *Đặt lịch ngay* trên thẻ AI mở trực tiếp biểu mẫu đặt lịch đã điền sẵn gói dịch vụ, địa chỉ và khung giờ. |
| **Hình 4.9.6b (c)** | `06/6d_02_AI.png` | Mobile AI | Phản hồi lập lịch bảo dưỡng máy lạnh kèm thẻ thiết bị tương tác trên giao diện chat thống nhất. |

---

## Ghi chú trung thực cho mục Hạn chế (Chương 5)
1. **Nhánh VNPAY Sandbox tương tác trên Mobile (`4b_05..07`, `4c_03..08`):** App Android truyền `returnUrl="homecare://payment-result"` và IPN qua HTTPS tunnel; nhánh thanh toán thẻ NCB tương tác trên WebView Sandbox và luồng mua kèm lắp đặt nối tiếp được ghi nhận `BLOCKED / PENDING_MANUAL` trong manifest thay vì mô phỏng giả.
2. **Độ ổn định cấu trúc `ReplyPlan` trên model nhẹ (`gemini-3.1-flash-lite`):** Với câu hỏi lập kế hoạch đa thiết bị mở rộng (`6d`), model nhẹ đôi khi vượt giới hạn retry cấu trúc (`UnexpectedModelBehavior`); truy vấn theo từng thiết bị cụ thể hoạt động ổn định (`OK`).
