import { chromium } from 'file:///c:/Projects/homecare/homecare-web/node_modules/@playwright/test/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const DV = 'c:/Projects/homecare/docs/QA/thesis-figures/demo_video';
const SCENES = path.join(DV, 'scenes');
const AKS_TXT = 'C:/Users/tuana/.gemini/antigravity/brain/07cc3211-5034-42d9-ba15-c1f3d534e62f/scratch/vercel-aks-demo/aks_live_status.txt';
const css = `*{box-sizing:border-box;margin:0;padding:0;}body{width:1920px;height:1080px;font-family:'Segoe UI',system-ui,sans-serif;overflow:hidden;}`;

function titleCard(tag, title, sub, pills = []) {
  const ph = pills.map(p => `<span class="p">${p}</span>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:radial-gradient(circle at 18% 22%,rgba(16,185,129,.25),transparent 44%),radial-gradient(circle at 82% 78%,rgba(5,150,105,.25),transparent 46%),linear-gradient(135deg,#05140f,#0a261d 55%,#061812);color:#f4faf7;display:flex;align-items:center;justify-content:center;}
  .w{text-align:center;max-width:1400px;padding:48px;}
  .t{display:inline-block;padding:10px 26px;border-radius:999px;background:rgba(16,185,129,.16);border:1px solid rgba(52,211,153,.45);color:#6ee7b7;font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:32px;}
  h1{font-size:74px;font-weight:700;letter-spacing:-.02em;line-height:1.12;margin-bottom:24px;}
  .s{font-size:28px;color:#c3dfd2;line-height:1.5;margin:0 auto 40px;max-width:1080px;}
  .ps{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;}
  .p{padding:12px 24px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);font-size:21px;color:#e4f5ed;}
  </style></head><body><div class="w"><div class="t">${tag}</div><h1>${title}</h1><p class="s">${sub}</p><div class="ps">${ph}</div></div></body></html>`;
}

function phoneBg(tag, title, bullets) {
  const bh = bullets.map(x => `<li><span class="ck">✓</span><span>${x}</span></li>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:radial-gradient(circle at 75% 45%,rgba(16,185,129,.22),transparent 45%),linear-gradient(135deg,#05140f,#0b261d);color:#f4faf7;display:flex;align-items:center;padding:80px 100px;}
  .l{width:54%;padding-right:44px;}
  .t{display:inline-block;padding:9px 20px;border-radius:999px;background:rgba(16,185,129,.16);border:1px solid rgba(52,211,153,.42);color:#6ee7b7;font-size:18px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-bottom:24px;}
  h1{font-size:52px;font-weight:700;line-height:1.15;margin-bottom:32px;}
  ul{list-style:none;display:flex;flex-direction:column;gap:20px;}
  li{display:flex;gap:14px;font-size:25px;color:#d0e8dc;line-height:1.4;}
  .ck{color:#34d399;font-weight:700;}
  .f{position:fixed;bottom:52px;left:100px;font-size:18px;color:#7da596;letter-spacing:.06em;text-transform:uppercase;}
  </style></head><body><div class="l"><div class="t">${tag}</div><h1>${title}</h1><ul>${bh}</ul></div><div class="f">Ứng dụng di động HomeCare</div></body></html>`;
}

function ov(role, action) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:transparent;}
  .b{position:fixed;left:48px;bottom:42px;display:inline-flex;align-items:center;gap:16px;padding:13px 26px;border-radius:14px;background:rgba(5,20,15,.90);border:1px solid rgba(52,211,153,.48);box-shadow:0 16px 36px rgba(0,0,0,.42);}
  .d{width:11px;height:11px;border-radius:50%;background:#34d399;}
  .l{font-size:15px;font-weight:700;color:#6ee7b7;letter-spacing:.1em;text-transform:uppercase;}
  .t{font-size:23px;font-weight:600;color:#f4faf7;}
  </style></head><body><div class="b"><span class="d"></span><div><div class="l">${role}</div><div class="t">${action}</div></div></div></body></html>`;
}

function opsCard(aksText, img1B64, img2B64) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body{background:linear-gradient(135deg,#04110d,#092019);color:#f0faf5;padding:42px 54px;display:flex;flex-direction:column;gap:22px;}
  .hdr{display:flex;justify-content:space-between;align-items:center;}
  .tag{padding:8px 20px;border-radius:999px;background:rgba(16,185,129,.18);border:1px solid rgba(52,211,153,.45);color:#6ee7b7;font-size:17px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;}
  h1{font-size:38px;font-weight:700;}
  .grid{display:grid;grid-template-columns:1.05fr 1fr;gap:24px;flex:1;min-height:0;}
  .term{background:#060c10;border:1px solid rgba(52,211,153,.35);border-radius:16px;padding:22px;display:flex;flex-direction:column;overflow:hidden;}
  .tt{font-size:16px;color:#6ee7b7;font-weight:700;margin-bottom:12px;font-family:Consolas,monospace;}
  pre{font-family:Consolas,monospace;font-size:14px;line-height:1.45;color:#d1fae5;white-space:pre-wrap;word-break:break-all;}
  .gcol{display:flex;flex-direction:column;gap:18px;}
  .gbox{background:#0b1713;border:1px solid rgba(52,211,153,.32);border-radius:16px;padding:14px;flex:1;display:flex;flex-direction:column;}
  .gt{font-size:16px;color:#a7f3d0;font-weight:600;margin-bottom:8px;}
  .gbox img{width:100%;height:365px;object-fit:cover;border-radius:10px;}
  </style></head><body>
  <div class="hdr">
    <div><h1>Giám sát Vận hành &amp; Mở rộng Tự động</h1></div>
    <div class="tag">Cụm Microservices • HPA • Grafana</div>
  </div>
  <div class="grid">
    <div class="term">
      <div class="tt">$ kubectl -n homecare get pods,hpa,ingress -o wide</div>
      <pre>${aksText.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</pre>
    </div>
    <div class="gcol">
      <div class="gbox"><div class="gt">Tổng quan lưu lượng &amp; độ trễ API Gateway</div><img src="data:image/png;base64,${img1B64}"/></div>
      <div class="gbox"><div class="gt">Tài nguyên cụm &amp; mở rộng tự động (HPA)</div><img src="data:image/png;base64,${img2B64}"/></div>
    </div>
  </div></body></html>`;
}

const aksTxt = fs.readFileSync(AKS_TXT, 'utf-8');
const g1 = fs.readFileSync('c:/Projects/homecare/docs/QA/thesis-figures/screenshots/operations/ops-01-grafana-overview.png').toString('base64');
const g2 = fs.readFileSync('c:/Projects/homecare/docs/QA/thesis-figures/screenshots/operations/ops-03-grafana-k8s.png').toString('base64');

const b = await chromium.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });

const items = [
  ['00_intro/slide.png', false, titleCard('Trình diễn Sản phẩm Thực tế', 'Hệ sinh thái Dịch vụ Gia đình HomeCare', 'Nền tảng kết nối hộ gia đình, đơn vị dịch vụ, kỹ thuật viên, nhà bán hàng và quản trị viên trên một hệ thống thống nhất.', ['1. Đối tác & Nguồn lực', '2. Dịch vụ A–Z', '3. Thương mại & Thanh toán', '4. Thiết bị & Bảo hành', '5. Trợ lý AI Đa tác nhân', '6. Quản trị Nền tảng'])],
  ['07_outro/slide.png', false, titleCard('HomeCare — Chăm sóc Ngôi nhà Thông minh', 'Trọn vẹn Quy trình Thực tế Đa nền tảng', 'Trải nghiệm đồng bộ giữa Web và ứng dụng di động cho cả sáu nhóm chức năng trọng tâm của hệ sinh thái.', ['Đối tác & Điều phối', 'Thi công & Nghiệm thu', 'Thương mại & VNPay', 'Thiết bị & Bảo hành', 'Trợ lý AI An toàn', 'Quản trị & Giám sát'])],
  ['06b_ops_monitoring/slide.png', false, opsCard(aksTxt, g1, g2)],
  ['05e_ai_safety_android/phone_bg.png', false, phoneBg('Trợ lý AI — Đồng bộ Đa nền tảng', 'Mở lại lịch sử & đặt lịch ngay trên Android', ['Mở lịch sử hội thoại đã đồng bộ từ phiên bản Web', 'Xem nguyên vẹn nội dung tư vấn và thẻ gói dịch vụ', 'Bấm trực tiếp thẻ dịch vụ để chuyển sang màn hình đặt lịch điền sẵn', 'Bảo đảm an toàn dữ liệu và xác nhận từ người dùng'])],
  ['01_partner_setup/overlay.png', true, ov('Đối tác', 'Đăng ký tổ chức & thiết lập nguồn lực vận hành')],
  ['02_service_az/overlay.png', true, ov('Dịch vụ A–Z', 'Đặt lịch, điều phối, thi công, nghiệm thu & đánh giá 5 sao')],
  ['03_commerce_vnpay/overlay.png', true, ov('Thương mại', 'Chọn sản phẩm, giỏ hàng & thanh toán trực tuyến VNPay')],
  ['04_devices_warranty/overlay.png', true, ov('Khách hàng', 'Quản lý hồ sơ thiết bị gia đình, bảo hành & lịch hẹn')],
  ['05a_ai_compare_book/overlay.png', true, ov('Trợ lý AI', 'So sánh gói dưới 300.000đ & đặt lịch trực tiếp trong chat')],
  ['05b_ai_device_maint/overlay.png', true, ov('Trợ lý AI', 'Kiểm tra thiết bị, bảo hành & tạo lịch nhắc bảo trì định kỳ')],
  ['05c_ai_vision_hazard/overlay.png', true, ov('Trợ lý AI', 'Chẩn đoán ảnh sự cố, cảnh báo an toàn & gợi ý gói khẩn cấp')],
  ['05d_ai_weblookup_orders/overlay.png', true, ov('Trợ lý AI', 'Tra cứu mã lỗi kèm nguồn tham khảo & theo dõi đơn thực tế')],
  ['06_admin/overlay.png', true, ov('Quản trị viên', 'Duyệt tổ chức, bảo hành, tranh chấp & kiểm duyệt đánh giá')],
];

for (const [rel, tr, html] of items) {
  const full = path.join(SCENES, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  await p.setContent(html, { waitUntil: 'load' });
  await p.screenshot({ path: full, omitBackground: tr });
  console.log('[MODULAR CARD]', rel);
}
await b.close();
