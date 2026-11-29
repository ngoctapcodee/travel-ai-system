# Spec Kit: tổng quan, cài đặt và bằng chứng nguồn gốc

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Spec Kit, SDD và các công cụ khác nhau

SDD giữ ý định thành artifact có cấu trúc, review rồi phân thành việc kiểm chứng được trước khi giao agent thực thi. Spec Kit là toolkit gồm CLI, template, script và hướng dẫn workflow; agent đọc hướng dẫn rồi viết tài liệu/code. Một prompt viết code trực tiếp thường thiếu baseline, ID yêu cầu, dependency và gate có thể rà lại. Tuy nhiên spec sai vẫn có thể sinh code sai rất nhất quán.

| Thành phần | Vai trò | Không tự cung cấp |
|---|---|---|
|Spec Kit|Quy trình, scaffold, template, task/traceability|PM, ngân sách, approval stakeholder, bằng chứng runtime|
|Coding agent (trong dự án có tích hợp Codex)|Đọc file, suy luận, gọi tool, sửa code/test theo quyền|Quyền quyết định nghiệp vụ hoặc nghiệm thu thay người|
|GitHub Issues/Projects|Owner, backlog, trạng thái, thảo luận, liên kết WBS|Code đúng hay accepted chỉ vì closed|
|Git|Version/diff/branch/commit; pin baseline|Ước lượng effort hay tỷ lệ đóng góp chỉ bằng count|
|CI/test|Chạy kiểm tra trên source/environment xác định|Coverage toàn bộ requirement nếu không có mapping|

Đối chiếu upstream ngày audit: [GitHub Spec Kit](https://github.com/github/spec-kit) và [converge template](https://github.com/github/spec-kit/blob/main/templates/commands/converge.md). **Converge có trong upstream main tại lần đọc này**, và có manifest cài local 1.0.6. Điều này bổ sung kết luận audit cũ chỉ xác nhận local. Không suy ra mọi phiên bản cũ đều có converge hay slash command nào cũng chạy được trong mọi integration. Nội dung tiếng Việt, vai trò BA/Dev/QC và constitution TravelAI là tùy biến của dự án. Upstream main là nguồn thay đổi theo thời gian; baseline để giảng viên mở vẫn là file local.

## Cách cài thực tế: chứng cứ và phần chưa khôi phục

`L:.specify/init-options.json:1` ghi `here:true`, `integration:codex`, `ai:codex`, `ai_skills:true`, `script:sh`, `feature_numbering:sequential`, `speckit_version:1.0.6`. `integration.json` xác nhận 1.0.6 và `invoke_separator:-`. Hai manifest ghi cài ngày 04/11/2026, mười SKILL.md cùng hash; workflow registry ghi bundled speckit 1.0.1. Đây là metadata được lưu, không là raw terminal transcript chứng minh nguyên văn lệnh đã gõ.

**PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC**. Lệnh tương đương minh họa theo `specify init --help` runtime 1.0.6:

```bash
specify init --here --integration codex --integration-options="--skills"
```

- `specify`: CLI scaffold và quản lý Spec Kit, không phải model sinh code.
- `init`: cài hạ tầng/templates/scripts/workflow và tích hợp agent từ asset bundled theo help đã đọc.
- `--here`: làm việc ở thư mục hiện tại; không bắt buộc tạo repo mới.
- `--integration codex`: chọn adapter cho Codex; mode skills tạo hướng dẫn tương ứng. Chỉ lệnh ngắn không có integration-options chưa đủ chứng minh đã chọn skills.
- `--integration-options="--skills"`: ví dụ help hiện tại để chọn chế độ skills; metadata local ghi true. Không khẳng định cờ này có trong nguyên văn lịch sử.
- `.specify` chứa config, templates, scripts, constitution, workflow; `.agents/skills` chứa instructions được agent đọc. `specs/` là artifact theo feature, không phải mọi nội dung được init tự điền.

**Không chạy lại init trong audit** vì có thể thay file. Không gọi `$speckit-implement`/converge chỉ để xem kết quả.

## Kiểm tra phiên bản và trạng thái đã thực hiện

- `command -v specify` → `/home/ngoc49/.local/bin/specify`.
- `specify version` → CLI 1.0.6, Python 3.14.8, Linuxx 86_64; chỉ là runtime hiện tại, không chứng minh environment 04/11 giống hệt.
- `specify init --help` → có ví dụ `--here --integration codex --integration-options="--skills"`.
- `specify check` → “Specify CLI is ready to use!”; nhiều agent khác không cài là thông tin inventory, không lỗi TravelAI. Không kiểm cập nhật on line bằng self check.
- `AGENTS.md:40` trỏ `.agents/skills`; skill runtime có thể được tải theo ngữ cảnh phiên. Trong phiên audit này đọc để giải thích, không tự coi các tên skill trong repo thành skill đã được tool host đăng ký.

## Cạm bẫy feature đang chọn

`L:.specify/feature.json:1` hiện chọn **specs/002-cinematic-3 d**, dù AGENTS.md giới thiệu 001. `common.sh:163` resolve feature có override/con trỏ; `--paths-only` dùng`--no-persist` ở check-prerequisites.sh: 101 để tránh ghi sideeffect. Chạy skill mà không xác định feature có thể sửa nhầm 002. Nhánh`feature/travelai-v2` không tự quyết định tên thư mục spec.

Template override stack thực tế trong common.sh: 497: projectoverrides→presets→extensions→core. Thư mục override/preset/extension chưa có trong cây kiểm kê; không giả định hook tồn tại. Mỗi SKILL có mô tả before/after hook nhưng `.specify/extensions.yml` NOT FOUND.

## Liên hệ học phần

GV Week03 yêu cầu traceability; Spec Kit hỗ trợ FR→plan→task→test. GV Week 06 yêu cầu quality gate/DoD; constitution/checklist/analyze hỗ trợ quy tắc. GV Week 09 yêu cầu prompt/output thật; artifact hiện có chỉ xác nhận đầu ra/decision record, chưa đủ lịch sử tương tác. GV Week10 đặt accountability ở con người; agent không thay PM/peer/stakeholder. GV Week11 yêu cầu formal change; sửa spec không tự là CR được duyệt.

## Xác minh con trỏ chỉ đọc ở cuối audit

Đã chạy `bash .specify/scripts/bash/check-prerequisites.sh --json --paths-only`: FEATURE_DIR trỏ `specs/002-cinematic-3d`; JSON BRANCH ghi `002-cinematic-3d`. **Git branch thực vẫn là feature/travelai-v2** theo git branch --show-current. Không dùng trường BRANCH của resolver này thay trạng thái Git thật. Mode paths-only không persist; SHA-256 file gốc sau kiểm tra giữ nguyên.
