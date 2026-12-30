# HomeCare Complete Real-World Ecosystem Demo — Final Production Report

> Recorded live on **2026-12-30** against **Vercel Web** (`https://homecare-uit.vercel.app`), **Azure Kubernetes Service (`aks-homecare`)** (`https://homecare-api-uit.eastasia.cloudapp.azure.com` + `ai-api:8000` / `ai-worker`), and **Android Emulator (`emulator-5554`)** built directly with `API_BASE_URL=https://homecare-api-uit.eastasia.cloudapp.azure.com/api/v1/` (direct HTTPS, zero port-forward).
> Zero junk organizations or products created in DB. Zero static screenshots substituted for live UI. Zero fabricated states.

## 1. Output Deliverables (`docs/QA/thesis-figures/output/`, NOT committed to Git)

| File | Description |
| --- | --- |
| `HomeCare-Complete-Ecosystem-16x9.mp4` | Single unified master video (`1920×1080`, `16:9`, `30 fps`, `H.264`, `AAC 48 kHz`, `-14 LUFS`, `452.48s` / `7m32s`, `22.13 MB`) with embedded `vie` & `eng` subtitle tracks |
| `HomeCare-Complete-Ecosystem-16x9.vi.srt` | Vietnamese subtitle sidecar |
| `HomeCare-Complete-Ecosystem-16x9.en.srt` | English subtitle sidecar |
| `recording-manifest.json` | Machine-readable timeline, actors, platforms, source clips, and verified entity IDs |
| `full-ecosystem-demo-report.md` | This verification report |

*(Previous scattered demo `.mp4`/`.srt` files in `output/` were removed as requested.)*

## 2. Live Verified Entities & Cross-Platform Correlation

### A. Connected E2E Booking (Flow 03 → 06)
| Field | Real Verified Value |
| --- | --- |
| **Booking UUID** | `c0106eb2-0c12-4c87-b53d-bbbb02e6e13c` |
| **Web Display Code** | `#C0106EB2` |
| **Technician Android Display Code** | `#E6E13C` (last 6 hex chars of same UUID) |
| **HTTP Creation Result** | `POST /api/gateway/bookings → 201 Created` (`2026-12-30T13:59:20.976Z`) |
| **Customer Account** | `demo-customer-04@homecare.test` (`Phạm Ngọc Mai`) |
| **Provider Organization** | `Điện Lạnh Gia Đình Sài Gòn (Demo)` (`demo-owner-orgsgac@homecare.test`) |
| **Assigned Technician** | `tech_sg_ac_3@homecare.test` (`KTV SG_AC_3`) via `AI_DISPATCHER` (`13:59:24.128Z`) |
| **Service & Price** | `Vệ sinh máy lạnh treo tường 1–1.5 HP (Gói tiêu chuẩn)` (`2259058b-11fe-42fa-b35b-431bcf630985`, `180,000 VND`) |
| **Preferred Slot** | `04/01/2027 • 09:00–10:00 ICT` (`2027-01-04T02:00:00Z`) |
| **Entered Note** | `May lanh phong khach lam mat kem, can ve sinh dinh ky [VERCEL-AKS-E2E]` |
| **Verified Channels** | Customer Web (`/bookings/c0106eb2-...`), Customer Android (`emulator-5554`), Provider Web (`/org/operations/booking:c0106eb2-...`), Technician Web (`/technician/jobs/c0106eb2-...`), Technician Pro Android (`#E6E13C`) |

### B. Real Commerce COD Transaction (Flow 07)
- **Order UUID:** `33127775-5492-4f76-b4a3-abdc01a4dfc1` (`#33127775`)
- **HTTP Creation Result:** `POST /api/gateway/orders → 201 Created`
- **Flow Verified Live:** `/products` → Product detail → `Thêm vào giỏ` → `/cart` → `/checkout` (COD) → redirected to `/orders/33127775-5492-4f76-b4a3-abdc01a4dfc1`.

### C. Live AI Agent on Azure AKS (Flow 08)
- **Endpoint:** `https://homecare-uit.vercel.app/ai` → `gateway-service` (`AI_URL=http://ai-api:8000`) → `ai-api` + `ai-worker` (`sha-b17a00544ffc`).
- **Turn 1 (`ok1=true`):** `"Máy lạnh nhà tôi chạy nhưng không lạnh, kiểm tra giúp tôi nguyên nhân và thiết bị đang có"` — full multi-agent response rendered.
- **Turn 2 (`ok2=true`):** `"Tìm dịch vụ vệ sinh máy lạnh dưới 300.000đ"` — live service search cards rendered (`3,825` chars total page content).

## 3. Flow Coverage Matrix

| Flow | Platform(s) | Source Clip | Status |
| --- | --- | --- | --- |
| Flow 01 – Org Onboarding | Web (`/register/org`) | `f01_org_onboarding_form.webm` | Recorded live (no junk org submitted) |
| Flow 02 – Org Resources | Web (`/org`, `settings`, `services`, `workforce`, `dispatch`) | `f02_org_resources.webm` | Recorded live (`orgSgAc`) |
| Flow 03A – Customer Web Booking | Web (`/`, `services`, `bookings`) | `f03_customer_web_booking.webm` | Created `#C0106EB2` (`201 Created`) |
| Flow 03B – Customer Android | Android (`emulator-5554` → AKS) | `f03b_customer_android.mp4` | Recorded live |
| Flow 04 – Provider Dispatch | Web (`/org/operations`, `#C0106EB2`, `workforce`, `commerce`) | `f04_provider_dispatch.webm` | Verified `#C0106EB2` → `KTV SG_AC_3` |
| Flow 05A – Technician Web | Web (`/technician`, `/jobs/c0106eb2-...`, `schedule`, `history`) | `f05a_technician_web.webm` | Verified `#C0106EB2` as `tech_sg_ac_3` |
| Flow 05B – Technician Android | Android (`tech_sg_ac_3` → AKS) | `f05b_technician_android.mp4` | Verified `#E6E13C` (`c0106eb2-...`) |
| Flow 06 – Customer Follow-up & Devices | Web (`/bookings/c0106eb2-...`, `/appliances`) | `f06_customer_followup_devices.webm` | Verified synced status & household devices |
| Flow 07 – Commerce COD | Web (`/products`, `cart`, `checkout`, `orders/33127775-...`) | `f07_commerce_cod.webm` | Created COD Order `#33127775` (`201`) |
| Flow 08 – Live AI Agent | Web (`/ai` → AKS `ai-api:8000`) | `f08_ai_agent_live.webm` | Both live turns completed (`ok1/ok2=true`) |
| Flow 09 – Admin Governance | Web (`/admin`, `organizations`, `disputes`, `warranties`, `reviews`, `catalog`, `governance`) | `f09_admin_governance.webm` | Recorded live |

## 4. Honest Limitations & Production Notes
1. **No physical live-action human footage:** Only authentic live screen recordings from Vercel Web and Android Emulator were captured.
2. **No junk Organization submitted:** Flow 01 shows the live `/register/org` form without polluting Azure DB; Flow 02–06 use the approved organization `Điện Lạnh Gia Đình Sài Gòn (Demo)`.
3. **E2E Booking `#C0106EB2` stops truthfully at `ASSIGNED / PLANNED`:** Earliest open slot on AKS was `04/01/2027 • 09:00` (`technicianCommitted=false`), so Technician B1–B4 check-in/handover buttons are intentionally hidden until the execution window opens. Completion and review were not faked.
4. **Voice-over language:** Narration uses English `Microsoft Zira Desktop` (Windows local TTS); full bilingual **Vietnamese (`.vi.srt`)** and **English (`.en.srt`)** subtitles are embedded in the MP4 and provided as sidecar files.
