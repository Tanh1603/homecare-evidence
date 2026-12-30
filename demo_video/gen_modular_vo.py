import base64
import json
import subprocess
import time
import urllib.request
from pathlib import Path

DV = Path(r"c:\Projects\homecare\docs\QA\thesis-figures\demo_video")
SCENES = DV / "scenes"

KEY = ""
for line in Path(r"c:\Projects\homecare\homecare-ai-agent\.env.prod").read_text(encoding="utf-8").splitlines():
    if line.startswith("LLM_API_KEY=") or line.startswith("GEMINI_API_KEY="):
        KEY = line.split("=", 1)[1].strip().strip('"').strip("'")
        break
assert KEY, "Missing Gemini API key"

MODELS = [
    "gemini-2.5-flash-preview-tts",
    "gemini-3.8-flash-tts",
]
VOICE = "Kore"

# Clean business-only Vietnamese narration (zero Vercel/AKS/Malaysia/model names/hardcoded order IDs/UUIDs!)
SCRIPTS = {
    "00_intro": (
        "Chào mừng quý thầy cô đến với phần trình diễn hệ sinh thái dịch vụ gia đình HomeCare. "
        "Nền tảng kết nối đồng bộ hộ gia đình, đơn vị dịch vụ, kỹ thuật viên, nhà bán hàng và quản trị viên "
        "qua sáu nhóm chức năng cốt lõi từ đặt lịch dịch vụ, thương mại điện tử, quản lý thiết bị cho đến trợ lý AI hỗ trợ ra quyết định."
    ),
    "01_partner_setup": (
        "Đầu tiên là quy trình tham gia của đơn vị đối tác. Doanh nghiệp đăng ký hồ sơ trực tuyến trên biểu mẫu công khai. "
        "Sau khi được quản trị viên phê duyệt, chủ tổ chức thiết lập đầy đủ hồ sơ năng lực, danh mục gói dịch vụ, biểu phí, "
        "đội ngũ kỹ thuật viên, chứng chỉ hành nghề và lịch ca trực trên Cổng Đối tác."
    ),
    "02_service_az": (
        "Tiếp theo là luồng dịch vụ trọn vẹn từ đầu đến cuối. Khách hàng tìm gói vệ sinh máy lạnh, chọn khung giờ phù hợp, "
        "mô tả tình trạng thiết bị và xác nhận đặt lịch. Đơn được điều phối tự động cho kỹ thuật viên phù hợp theo chuyên môn và ca trực. "
        "Tại hiện trường, kỹ thuật viên tiếp nhận công việc, bắt đầu thi công, tải ảnh minh chứng thực tế và gửi hoàn tất nghiệm thu. "
        "Khách hàng kiểm tra hình ảnh bàn giao, bấm nghiệm thu hoàn tất và gửi đánh giá năm sao; ngay sau đó ca làm việc xuất hiện trong lịch sử hoàn thành của kỹ thuật viên."
    ),
    "03_commerce_vnpay": (
        "Ở luồng thương mại điện tử, khách hàng chọn vật tư còn tồn kho, thêm vào giỏ hàng và chọn thanh toán trực tuyến qua cổng VNPay. "
        "Sau khi nhập thông tin thẻ ngân hàng nội địa và xác thực mã OTP, hệ thống tự động chuyển hướng về trang chi tiết đơn hàng "
        "với trạng thái đã xác nhận và đã thanh toán thành công."
    ),
    "04_devices_warranty": (
        "Với tính năng quản lý thiết bị gia đình và bảo hành, người dùng theo dõi đầy đủ danh sách các thiết bị điện lạnh đã đăng ký, "
        "thời hạn bảo hành điện tử, chu kỳ bảo dưỡng định kỳ cùng toàn bộ lịch sử đặt lịch dịch vụ."
    ),
    "05a_ai_compare_book": (
        "Chuyển sang Trợ lý AI HomeCare với năm kịch bản nghiệp vụ trọng tâm. "
        "Trước hết là so sánh gói dịch vụ dưới 300 nghìn đồng theo giá và đánh giá. "
        "Trợ lý tổng hợp các gói phù hợp kèm thẻ gợi ý trực quan; khách hàng bấm Đặt lịch ngay để mở biểu mẫu điền sẵn dịch vụ, "
        "xác nhận đặt lịch và kiểm tra ngay đơn mới trong danh sách lịch hẹn."
    ),
    "05b_ai_device_maint": (
        "Thứ hai, trợ lý truy vấn trực tiếp danh sách thiết bị và tình trạng bảo hành thực tế của hộ gia đình. "
        "Khi người dùng yêu cầu tạo lịch nhắc bảo trì định kỳ sáu tháng cho máy lạnh, "
        "trợ lý hiển thị thẻ xác nhận thao tác ngay trong hội thoại; sau khi người dùng bấm xác nhận, lịch bảo dưỡng được lưu ngay vào hồ sơ thiết bị."
    ),
    "05c_ai_vision_hazard": (
        "Thứ ba là khả năng chẩn đoán đa phương thức qua hình ảnh và cảnh báo an toàn. "
        "Khi khách hàng gửi ảnh ổ cắm máy lạnh bị cháy sém có mùi khét, trợ lý lập tức nhận diện nguy cơ chập điện, "
        "khuyến cáo ngắt cầu dao và tuyệt đối không tự sửa chữa. Khi hỏi nối tiếp trong cùng phiên trò chuyện, trợ lý giữ nguyên ngữ cảnh sự cố và gợi ý đúng gói xử lý khẩn cấp."
    ),
    "05d_ai_weblookup_orders": (
        "Thứ tư, khi khách hàng tra cứu mã lỗi kỹ thuật như lỗi U4 trên máy lạnh Daikin, "
        "trợ lý tìm kiếm tài liệu kỹ thuật trực tuyến và đính kèm nguồn tham khảo có đường dẫn kiểm chứng. "
        "Tiếp đó, người dùng hỏi nhanh tình trạng lịch hẹn và đơn hàng gần nhất rồi bấm mở thẳng trang chi tiết."
    ),
    "05e_ai_safety_android": (
        "Thứ năm là kiểm soát an toàn và đồng bộ đa nền tảng. Khi người dùng yêu cầu xem dữ liệu khách hàng khác hoặc ép tự đặt lịch không qua xác nhận, "
        "trợ lý từ chối lịch sự và dứt khoát. Trên ứng dụng Android, khách hàng mở mục lịch sử hội thoại, chọn đúng cuộc trò chuyện vừa trao đổi trên Web "
        "và bấm trực tiếp thẻ dịch vụ để chuyển sang màn hình đặt lịch điền sẵn thông tin."
    ),
    "06_admin": (
        "Tại Cổng Quản trị Nền tảng, quản trị viên giám sát tổng thể hệ thống, xét duyệt hồ sơ tổ chức mới, "
        "quản lý danh mục dịch vụ, theo dõi yêu cầu bảo hành, xử lý tranh chấp và kiểm duyệt đánh giá."
    ),
    "06b_ops_monitoring": (
        "Cuối cùng là giám sát vận hành và khả năng mở rộng tự động. "
        "Toàn bộ các dịch vụ vi mô vận hành ổn định trên cụm điều phối container với cơ chế tự động mở rộng theo tải "
        "và đồng bộ chỉ số lưu lượng, độ trễ thời gian thực về bảng điều khiển Grafana."
    ),
    "07_outro": (
        "Tổng kết lại, HomeCare đã hoàn thiện một hệ sinh thái dịch vụ gia đình đồng bộ giữa Web và di động, "
        "đáp ứng trọn vẹn từ quản lý đối tác, đặt lịch thi công, thương mại điện tử đến trợ lý AI an toàn. "
        "Xin chân thành cảm ơn quý thầy cô đã lắng nghe."
    ),
}

def probe_dur(p: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(p)],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())

def synth_one(key: str, text: str):
    sdir = SCENES / key
    sdir.mkdir(parents=True, exist_ok=True)
    (sdir / "subtitle.txt").write_text(text, encoding="utf-8")
    m4a = sdir / "voice.m4a"
    pcm = sdir / "voice.pcm"
    if m4a.exists() and m4a.stat().st_size > 10000:
        print(f"[VO CACHED] {key}: {probe_dur(m4a):.2f}s", flush=True)
        return
    payload = json.dumps({
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}},
        },
    }).encode("utf-8")
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={KEY}"
        for attempt in range(1, 3):
            try:
                req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                b64 = data["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]
                pcm.write_bytes(base64.b64decode(b64))
                subprocess.run([
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(pcm),
                    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", str(m4a),
                ], check=True)
                pcm.unlink(missing_ok=True)
                print(f"[VO OK/{model}] {key}: {probe_dur(m4a):.2f}s", flush=True)
                return
            except Exception as e:
                print(f"[VO RETRY {model}#{attempt}] {key}: {e}", flush=True)
                time.sleep(8 * attempt)
    raise RuntimeError(f"All TTS models failed for {key}")

def main():
    for key, text in SCRIPTS.items():
        sdir = SCENES / key
        m4a = sdir / "voice.m4a"
        existed = m4a.exists() and m4a.stat().st_size > 10000
        synth_one(key, text)
        if not existed:
            time.sleep(6)
    print("[ALL 13 MODULAR VO DONE]", flush=True)

if __name__ == "__main__":
    main()
