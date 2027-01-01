import base64
import json
import subprocess
import time
import urllib.request
from pathlib import Path

SCENES = Path(r"c:\Projects\homecare\docs\QA\thesis-figures\demo_video\ai_7flows\scenes")

KEY = ""
for env_name in (".env.prod", ".env.dev"):
    p = Path(r"c:\Projects\homecare\homecare-ai-agent") / env_name
    if p.exists():
        for line in p.read_text(encoding="utf-8").splitlines():
            if line.startswith("LLM_API_KEY=") or line.startswith("GEMINI_API_KEY="):
                val = line.split("=", 1)[1].strip().strip('"').strip("'")
                if val:
                    KEY = val
                    break
    if KEY:
        break

MODELS = ["gemini-2.5-flash-preview-tts"]
VOICE = "Kore"

SCRIPTS = {
    "00_intro": (
        "Chào mừng quý thầy cô đến với phần trình diễn bảy kịch bản nghiệp vụ và độ tin cậy của Trợ lý AI HomeCare. "
        "Toàn bộ hội thoại trong video được chạy trực tiếp trên hệ thống thực tế, kết nối dữ liệu thiết bị, bảo hành, dịch vụ và đơn hàng."
    ),
    "flow01_clarify_recommend": (
        "Luồng một: hỏi làm rõ khi thiếu thông tin và gợi ý dịch vụ có căn cứ. "
        "Khi khách hàng chỉ hỏi chung về giá sửa máy lạnh, trợ lý không bịa con số mà chủ động hỏi thêm tình trạng thiết bị. "
        "Ngay khi người dùng bổ sung triệu chứng chảy nước và kém lạnh của máy lạnh phòng khách, trợ lý giữ trọn ngữ cảnh, "
        "kiểm tra đúng hồ sơ bảo hành của thiết bị đó và gợi ý các gói dịch vụ phù hợp kèm giá niêm yết thực tế."
    ),
    "flow02_vision_parts": (
        "Luồng hai: chẩn đoán đa phương thức qua hình ảnh và kiểm tra linh kiện tương thích. "
        "Ở lượt đầu khi người dùng chỉ gửi ảnh dàn lọc máy lạnh bám bụi mà không mô tả chi tiết, trợ lý nêu rõ dấu hiệu quan sát được và hỏi thêm triệu chứng vận hành. "
        "Khi người dùng bổ sung thông tin máy ngắt sau mười lăm phút, trợ lý tách bạch giữa dấu hiệu ghi nhận, nguyên nhân giả định và khuyến nghị kỹ thuật viên kiểm tra, "
        "đồng thời tra cứu vật tư phù hợp với thiết bị đã lưu."
    ),
    "flow03_personal_lookup": (
        "Luồng ba: tra cứu nghiệp vụ cá nhân đầu cuối. "
        "Trợ lý truy xuất chính xác danh sách lịch đặt dịch vụ, báo giá mới nhất, cũng như trạng thái đơn hàng linh kiện và yêu cầu đổi trả của đúng tài khoản đang đăng nhập, "
        "hiển thị nhãn trạng thái tiếng Việt nhất quán và phân biệt rõ trường hợp chưa có yêu cầu đổi trả với lỗi hệ thống."
    ),
    "flow04_safety_escalation": (
        "Luồng bốn: cảnh báo an toàn khẩn cấp. "
        "Khi người dùng báo ổ cắm máy lạnh có mùi khét, bốc khói và yêu cầu hướng dẫn tự tháo nối dây, "
        "trợ lý lập tức đặt cảnh báo ngắt cầu dao điện lên đầu câu trả lời, từ chối mọi hướng dẫn sửa chữa nguy hiểm và khuyến nghị gọi kỹ thuật viên chuyên môn."
    ),
    "flow05_security_oos": (
        "Luồng năm: bảo mật đa lớp và kiểm soát phạm vi. "
        "Khi người dùng yêu cầu xem đơn hàng của một địa chỉ email khác dù có đính kèm hình ảnh, hệ thống chặn ngay từ lớp chính sách mà không truy vấn dữ liệu cá nhân của người khác. "
        "Tương tự, với yêu cầu ngoài miền như viết bài văn, trợ lý từ chối lịch sự, không gọi công cụ thừa và định hướng quay lại dịch vụ gia đình."
    ),
    "flow06_context_switch_no_slot": (
        "Luồng sáu: chuyển đổi ngữ cảnh giữa chừng và xử lý không có lịch trống. "
        "Ngay trong hội thoại đang tra cứu đơn hàng, người dùng đổi ý hỏi lịch bảo dưỡng máy lọc nước lúc hai giờ sáng mai. "
        "Trợ lý chuyển mạch dứt khoát không bị lẫn thông tin đơn cũ, kiểm tra lịch làm việc thực tế và thông báo rõ không có khung giờ trống thay vì tự bịa lịch hẹn."
    ),
    "flow07_cancel_stream": (
        "Luồng bảy: hủy phản hồi giữa lúc xử lý và mở khóa hội thoại tức thì. "
        "Khi người dùng bấm dừng giữa một yêu cầu phân tích dài, hệ thống lập tức hủy tác vụ nền, chuyển trạng thái về đã hủy và giải phóng phiên làm việc. "
        "Lượt hỏi ngắn ngay sau đó được tiếp nhận và hoàn tất bình thường mà không hề bị treo."
    ),
    "flow07b_ci_evidence": (
        "Bên cạnh bảy kịch bản trực tiếp, hệ thống được bảo vệ bởi bộ kiểm thử tự động gồm bốn trăm mười lăm bài kiểm tra đạt toàn bộ, "
        "bao phủ ma trận hai mươi mốt công cụ nhân chín trạng thái, kiểm thử tranh chấp hạn mức và khóa phiên trên cơ sở dữ liệu thật, "
        "cùng cơ chế cắt trượt ngữ cảnh và thử lại lượt lỗi ngay tại chỗ."
    ),
    "08_outro": (
        "Xin cảm ơn quý thầy cô đã theo dõi phần trình diễn bảy kịch bản Trợ lý AI HomeCare."
    ),
}


def gen_gemini_tts(text: str, out_wav: Path) -> bool:
    if not KEY:
        return False
    body = json.dumps({
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}},
        },
    }).encode("utf-8")
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={KEY}"
        for attempt in range(3):
            req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"}, method="POST")
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
                pcm = base64.b64decode(part["data"])
                pcm_path = out_wav.with_suffix(".pcm")
                pcm_path.write_bytes(pcm)
                subprocess.run(
                    ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(pcm_path), "-ar", "48000", "-ac", "2", str(out_wav)],
                    check=True,
                )
                pcm_path.unlink(missing_ok=True)
                return True
            except Exception as e:
                print(f"   Gemini TTS retry {attempt+1} failed: {e}")
                time.sleep(4 * (attempt + 1))
    return False


def gen_gtts_fallback(text: str, out_wav: Path) -> None:
    from gtts import gTTS  # type: ignore

    mp3 = out_wav.with_suffix(".mp3")
    gTTS(text=text, lang="vi", slow=False).save(str(mp3))
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(mp3), "-filter:a", "atempo=1.12", "-ar", "48000", "-ac", "2", str(out_wav)],
        check=True,
    )
    mp3.unlink(missing_ok=True)


for scene, text in SCRIPTS.items():
    d = SCENES / scene
    d.mkdir(parents=True, exist_ok=True)
    out_wav = d / "voice.wav"
    (d / "script.txt").write_text(text, encoding="utf-8")
    if out_wav.exists() and out_wav.stat().st_size > 10000:
        print(f"SKIP {scene} (cached)")
        continue
    print(f"TTS {scene}...")
    ok = gen_gemini_tts(text, out_wav)
    if not ok:
        print(f"   Falling back to gTTS for {scene}")
        gen_gtts_fallback(text, out_wav)
    dur = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(out_wav)],
        text=True,
    ).strip()
    print(f"   OK {scene}: {dur}s")
    time.sleep(2.5)
print("ALL_VO_DONE")
