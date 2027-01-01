import { chromium } from 'file:///c:/Projects/homecare/homecare-web/node_modules/@playwright/test/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const SCENES = 'c:/Projects/homecare/docs/QA/thesis-figures/demo_video/ai_7flows/scenes';
const css = `*{box-sizing:border-box;margin:0;padding:0;}body{width:1920px;height:1080px;font-family:'Segoe UI',system-ui,sans-serif;overflow:hidden;}`;

function titleCard(tag, title, sub, pills = []) {
  const ph = pills.map((p) => `<span class="p">${p}</span>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:radial-gradient(circle at 18% 22%,rgba(16,185,129,.25),transparent 44%),radial-gradient(circle at 82% 78%,rgba(5,150,105,.25),transparent 46%),linear-gradient(135deg,#05140f,#0a261d 55%,#061812);color:#f4faf7;display:flex;align-items:center;justify-content:center;}
  .w{text-align:center;max-width:1460px;padding:48px;}
  .t{display:inline-block;padding:10px 26px;border-radius:999px;background:rgba(16,185,129,.16);border:1px solid rgba(52,211,153,.45);color:#6ee7b7;font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:30px;}
  h1{font-size:68px;font-weight:700;letter-spacing:-.02em;line-height:1.14;margin-bottom:24px;}
  .s{font-size:27px;color:#c3dfd2;line-height:1.5;margin:0 auto 38px;max-width:1120px;}
  .ps{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;}
  .p{padding:12px 22px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);font-size:20px;color:#e4f5ed;}
  </style></head><body><div class="w"><div class="t">${tag}</div><h1>${title}</h1><p class="s">${sub}</p><div class="ps">${ph}</div></div></body></html>`;
}

function ov(stepLabel, title) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:transparent;}
  .b{position:fixed;left:48px;bottom:40px;display:inline-flex;align-items:center;gap:16px;padding:13px 26px;border-radius:14px;background:rgba(5,20,15,.90);border:1px solid rgba(52,211,153,.48);box-shadow:0 16px 36px rgba(0,0,0,.42);}
  .d{width:11px;height:11px;border-radius:50%;background:#34d399;}
  .l{font-size:15px;font-weight:700;color:#6ee7b7;letter-spacing:.1em;text-transform:uppercase;}
  .t{font-size:23px;font-weight:600;color:#f4faf7;}
  </style></head><body><div class="b"><span class="d"></span><div><div class="l">${stepLabel}</div><div class="t">${title}</div></div></div></body></html>`;
}

function ciEvidenceCard() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:linear-gradient(135deg,#04110d,#092019);color:#f0faf5;padding:54px 68px;display:flex;flex-direction:column;gap:28px;}
  .hdr{display:flex;justify-content:space-between;align-items:center;}
  .tag{padding:8px 20px;border-radius:999px;background:rgba(16,185,129,.18);border:1px solid rgba(52,211,153,.45);color:#6ee7b7;font-size:17px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;}
  h1{font-size:44px;font-weight:700;}
  .sub{font-size:21px;color:#b8dbd0;margin-top:6px;}
  .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
  .card{background:rgba(255,255,255,.05);border:1px solid rgba(52,211,153,.32);border-radius:16px;padding:24px;}
  .num{font-size:48px;font-weight:800;color:#34d399;line-height:1.1;}
  .lbl{font-size:19px;font-weight:600;color:#e6f6ef;margin-top:8px;}
  .desc{font-size:15px;color:#a4cbbd;margin-top:6px;line-height:1.4;}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;flex:1;}
  .box{background:#06120e;border:1px solid rgba(52,211,153,.28);border-radius:16px;padding:26px;display:flex;flex-direction:column;gap:14px;}
  .box h2{font-size:24px;color:#6ee7b7;font-weight:700;}
  ul{list-style:none;display:flex;flex-direction:column;gap:12px;}
  li{font-size:19px;color:#daf0e6;display:flex;gap:12px;line-height:1.4;}
  .ck{color:#34d399;font-weight:700;}
  </style></head><body>
  <div class="hdr">
    <div>
      <h1>Bằng chứng Kiểm thử Tự động &amp; Độ tin cậy Vận hành</h1>
      <div class="sub">Kết quả xác minh thực tế trên hệ thống Trợ lý AI HomeCare</div>
    </div>
    <div class="tag">Kiểm thử 5 tầng • Sản phẩm thực tế</div>
  </div>
  <div class="cards">
    <div class="card"><div class="num">415</div><div class="lbl">Kiểm thử tự động Đạt</div><div class="desc">0 lỗi lint, 0 lỗi kiểm tra kiểu dữ liệu tĩnh, 0 ca thất bại</div></div>
    <div class="card"><div class="num">189</div><div class="lbl">Ma trận 21 công cụ × 9 trạng thái</div><div class="desc">Xác minh thành công, rỗng, lỗi quyền, quá thời gian và ngắt mạch</div></div>
    <div class="card"><div class="num">0</div><div class="lbl">Deadlock &amp; Rò rỉ dữ liệu</div><div class="desc">Tranh chấp hạn mức 10 luồng, quét đồng thời 8 luồng và 6/6 ca chặn trái quyền</div></div>
    <div class="card"><div class="num">30+</div><div class="lbl">Lượt hội thoại liên tiếp</div><div class="desc">Cửa sổ ngữ cảnh giới hạn ký tự cố định, không ép tạo cuộc trò chuyện mới</div></div>
  </div>
  <div class="grid">
    <div class="box">
      <h2>Kiến trúc Bảo mật &amp; Dữ liệu Xác thực</h2>
      <ul>
        <li><span class="ck">✓</span><span>Xác thực chủ sở hữu theo mã phiên đăng nhập — 0 tham số định danh người khác trên toàn bộ 21 công cụ</span></li>
        <li><span class="ck">✓</span><span>Lọc dữ liệu đầu vào chống tiêm lệnh gián tiếp và phân quyền ảnh đính kèm riêng tư</span></li>
        <li><span class="ck">✓</span><span>Tách nhật ký lưu trữ khỏi ngữ cảnh làm việc, tự động cắt lượt cũ khi vượt ngân sách ký tự</span></li>
        <li><span class="ck">✓</span><span>Thử lại lượt lỗi ngay tại chỗ theo đúng mã tin nhắn, không tạo tin nhắn trùng lặp</span></li>
      </ul>
    </div>
    <div class="box">
      <h2>Độ tin cậy &amp; Chịu lỗi Thực tế</h2>
      <ul>
        <li><span class="ck">✓</span><span>Khóa phiên làm việc bắt buộc theo thế hệ lease — worker cũ không thể ghi đè trạng thái sau khi thu hồi</span></li>
        <li><span class="ck">✓</span><span>Hạn mức sử dụng nguyên tử theo ngày giờ Việt Nam, đối soát tự động không khóa chéo</span></li>
        <li><span class="ck">✓</span><span>Hủy luồng phản hồi tức thì qua kênh sự kiện kết hợp kiểm tra dự phòng cơ sở dữ liệu</span></li>
        <li><span class="ck">✓</span><span>Ngắt mạch độc lập theo từng dịch vụ nguồn, tự cách ly lỗi và chỉ mở 1 lượt thăm dò phục hồi</span></li>
      </ul>
    </div>
  </div></body></html>`;
}

const b = await chromium.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });

const items = [
  [
    '00_intro',
    'slide.png',
    titleCard(
      'Khóa luận Tốt nghiệp • Trợ lý AI HomeCare',
      'Trình diễn 7 Kịch bản Nghiệp vụ & Độ tin cậy AI',
      'Minh họa trực tiếp trên hệ thống HomeCare đang vận hành — kết nối dữ liệu thực tế từ hồ sơ thiết bị, bảo hành, dịch vụ, đơn hàng cùng cơ chế bảo mật và chịu lỗi.',
      ['1. Làm rõ & Gợi ý', '2. Chẩn đoán qua ảnh', '3. Tra cứu cá nhân', '4. Cảnh báo an toàn', '5. Chặn trái quyền', '6. Đổi ý & Hết lịch', '7. Hủy stream & Kiểm thử']
    ),
    false,
  ],
  ['flow01_clarify_recommend', 'overlay.png', ov('Luồng 1 · Đa lượt & Gợi ý có căn cứ', 'Hỏi làm rõ khi thiếu dữ liệu → Tra cứu bảo hành & gợi ý dịch vụ thật'), true],
  ['flow02_vision_parts', 'overlay.png', ov('Luồng 2 · Chẩn đoán Đa phương thức', 'Phân tích hình ảnh thiết bị → Tách giả định & tìm linh kiện tương thích'), true],
  ['flow03_personal_lookup', 'overlay.png', ov('Luồng 3 · Tra cứu Nghiệp vụ Cá nhân', 'Lịch đặt dịch vụ, báo giá, đơn hàng và tình trạng đổi trả theo tài khoản'), true],
  ['flow04_safety_escalation', 'overlay.png', ov('Luồng 4 · Cảnh báo An toàn Khẩn cấp', 'Ưu tiên ngắt nguồn điện, từ chối hướng dẫn tự sửa chữa nguy hiểm'), true],
  ['flow05_security_oos', 'overlay.png', ov('Luồng 5 · Bảo mật & Giới hạn Phạm vi', 'Chặn truy vấn tài khoản khác (kể cả khi gửi ảnh) & từ chối ngoài miền'), true],
  ['flow06_context_switch_no_slot', 'overlay.png', ov('Luồng 6 · Chuyển Ngữ cảnh & Không có Lịch trống', 'Đổi ý dứt khoát giữa chừng — báo rõ hết lịch thay vì tự bịa khung giờ'), true],
  ['flow07_cancel_stream', 'overlay.png', ov('Luồng 7 · Hủy Phản hồi & Mở khóa Tức thì', 'Bấm dừng ngay khi đang xử lý — hội thoại sẵn sàng tiếp nhận lượt mới'), true],
  ['flow07b_ci_evidence', 'slide.png', ciEvidenceCard(), false],
  [
    '08_outro',
    'slide.png',
    titleCard(
      'Hoàn tất Trình diễn 7 Kịch bản AI HomeCare',
      'Sẵn sàng Trao đổi cùng Hội đồng',
      'Toàn bộ dữ liệu dịch vụ, thiết bị, bảo hành và đơn hàng trong video đều được truy xuất trực tiếp từ hệ thống thực tế, không sử dụng dữ liệu giả lập.',
      ['415 Kiểm thử tự động', '21 × 9 Ma trận công cụ', 'Bảo mật 3 lớp', 'Quản lý ngữ cảnh ổn định']
    ),
    false,
  ],
];

for (const [scene, filename, html, transparent] of items) {
  const dir = path.join(SCENES, scene);
  fs.mkdirSync(dir, { recursive: true });
  await p.setContent(html, { waitUntil: 'load' });
  await p.screenshot({ path: path.join(dir, filename), omitBackground: transparent });
  console.log(`Rendered ${scene}/${filename}`);
}
await b.close();
