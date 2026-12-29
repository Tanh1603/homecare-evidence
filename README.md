# HomeCare · Kho minh chứng khóa luận (`homecare-evidence`)

Kho lưu trữ ảnh minh chứng đã chuẩn hóa, khử trùng theo mã băm **SHA-256** (từ **446** ảnh xuống còn **182** ảnh độc bản, cộng **4** ảnh kiểm chứng live mới = **186** ảnh, `0` ảnh lỗi) cho hệ thống HomeCare.

## Cấu trúc thư mục

```text
homecare-evidence/
├── README.md
├── evidence.csv              # Bảng đối chiếu đầy đủ 186 ảnh (UTF-8, SHA-256, đường dẫn cũ/mới)
├── screenshots/
│   ├── web-desktop/          # 1440×900 (guest, customer, technician, organization, admin)
│   ├── web-responsive/       # 390×844 (guest, customer, technician, organization, admin)
│   ├── android/              # 1080×2400 (guest, customer, technician)
│   └── operations/           # Kubernetes (k3d), Grafana Cloud, QA summary
├── reports/
│   ├── journeys.md           # Bảng kết quả hành trình J01–J20
│   └── qa-summary.md         # Thống kê SHA-256, trạng thái CI/PR và các mục cần bổ sung
└── output/                   # Tài liệu Word/PDF gốc (giữ nguyên không chỉnh sửa)
```

## Báo cáo chính

- [Bảng hành trình J01–J20](reports/journeys.md)
- [Tổng hợp QA & khử trùng SHA-256](reports/qa-summary.md)
- [Bảng chỉ mục toàn bộ ảnh (evidence.csv)](evidence.csv)

## Phụ lục A · Năm repository gốc

- Backend API: https://github.com/Tanh1603/homecare-api
- Web Portal: https://github.com/Tanh1603/homecare-web
- Android App: https://github.com/Tanh1603/homecare-mobile
- AI Agent: https://github.com/Tanh1603/homecare-ai-agent
- Evidence Repo: https://github.com/Tanh1603/homecare-evidence
