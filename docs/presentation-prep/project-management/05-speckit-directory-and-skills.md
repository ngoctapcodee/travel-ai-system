# Toàn bộ cây Spec Kit, từng file và mười skill

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Cây đầy đủ trong phạm vi audit

Cây gồm cả file ẩn, JSON, YAML, script, template, reference, checklist và contracts. Không liệt kê node_modules/.git hoặc dữ liệu bí mật. Tất cả đường dẫn bên dưới có tồn tại tại lần chụp corpus; không tự tạo file thiếu. `validation.md` được tasks 001 nhắc tới nhưng **không tồn tại** trong feature 001.

```text
├── .agents/
│   ├── roles/
│   │   ├── ba.md
│   │   ├── dev.md
│   │   └── qc.md
│   └── skills/
│       ├── speckit-analyze/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-checklist/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-clarify/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-constitution/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-converge/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-implement/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-plan/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-specify/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       ├── speckit-tasks/
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── workflow.en.md
│       └── speckit-taskstoissues/
│           ├── SKILL.md
│           └── references/
│               └── workflow.en.md
├── .specify/
│   ├── .gitignore
│   ├── feature.json
│   ├── init-options.json
│   ├── integration.json
│   ├── integrations/
│   │   ├── codex.manifest.json
│   │   └── speckit.manifest.json
│   ├── memory/
│   │   ├── .constitution-template.json
│   │   └── constitution.md
│   ├── scripts/
│   │   └── bash/
│   │       ├── check-prerequisites.sh
│   │       ├── common.sh
│   │       ├── create-new-feature.sh
│   │       ├── resolve-template.sh
│   │       ├── setup-plan.sh
│   │       └── setup-tasks.sh
│   ├── templates/
│   │   ├── checklist-template.md
│   │   ├── constitution-template.md
│   │   ├── plan-template.md
│   │   ├── spec-template.md
│   │   └── tasks-template.md
│   └── workflows/
│       ├── speckit/
│       │   └── workflow.yml
│       └── workflow-registry.json
├── AGENTS.md
└── specs/
    ├── 001-travelai-cross-platform/
    │   ├── README.md
    │   ├── checklists/
    │   │   └── requirements.md
    │   ├── contracts/
    │   │   ├── booking-api.md
    │   │   └── storage.md
    │   ├── data-model.md
    │   ├── plan.md
    │   ├── quickstart.md
    │   ├── research.md
    │   ├── spec.md
    │   └── tasks.md
    ├── 002-cinematic-3d/
    │   ├── README.md
    │   ├── asset-manifest.draft.json
    │   ├── audit.md
    │   ├── checklists/
    │   │   ├── requirements.md
    │   │   └── ux-quality.md
    │   ├── contracts/
    │   │   ├── navigation.md
    │   │   ├── storage.md
    │   │   └── ui-interactions.md
    │   ├── data-model.md
    │   ├── plan.md
    │   ├── quickstart.md
    │   ├── research.md
    │   ├── review-package.md
    │   ├── spec.md
    │   ├── tasks.md
    │   └── ux-review.md
    └── README.md
```

## Kiểm kê từng file

### `AGENTS.md`

- **Loại / trạng thái: ** .md, 81 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`a895f0d93b0eb29db6338a60d21aa9bd6e3f45183cd835998d217e4db039924e`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Quy tắc repo, vai trò BA/Dev/QC, artifact handover và skill routing.
- **Input: ** Yêu cầu người dùng + constitution. **Output / quan hệ: ** Chỉ dẫn agent; mọi bước. **Công đoạn: ** all.
- **Nguồn: ** `L:AGENTS.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/.gitignore`

- **Loại / trạng thái: ** text, 9 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`8c908410d177a1ef3d0dee16d7ad55f2ac3333df3104c4d4adee1c9b82f1dbc1`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Pattern loại file hạ tầng Spec Kit khỏi track.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/.gitignore:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/feature.json`

- **Loại / trạng thái: ** .json, 1 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`4ea42839785b9acb091be8e84634b673b35210761ef59e08df7e989a875605a4`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Con trỏ feature hiện tại 002, không đồng nhất tên branch.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/feature.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/init-options.json`

- **Loại / trạng thái: ** .json, 9 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d93aa96c287e24c37ed3bf839ac51579cd086792583ea8eeac6749e781965349`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Tham số scaffold lưu khi init: codex, skills, sh, sequential, here, 1.0.6.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/init-options.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/integration.json`

- **Loại / trạng thái: ** .json, 15 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`1ec0d245d85f0f9bd454486a66c2ed2a5dd6c00ccd18215f7b98a3ac8cb07690`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Trạng thái integration codex 1.0.6 và invoke separator-.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/integration.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/integrations/codex.manifest.json`

- **Loại / trạng thái: ** .json, 17 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`32b33ca7333ce89e9e6cad3eb0bb13c9cde9394a1d391bd2b37df549919780ce`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Manifest các file và hash khi cài integration; phục vụ provenance/drift.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/integrations/codex.manifest.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/integrations/speckit.manifest.json`

- **Loại / trạng thái: ** .json, 19 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d0404a526ff50d9f62dadbae0b0bd225dd5425bf8702c3f9fca6d7ec264fe860`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Manifest các file và hash khi cài integration; phục vụ provenance/drift.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/integrations/speckit.manifest.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/memory/.constitution-template.json`

- **Loại / trạng thái: ** .json, 4 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`8fc4b39294bae0c10d59547ad7d415b6f0e890d656cbf7171dd567f4e9054711`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Metadata chọn template constitution.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/memory/.constitution-template.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/memory/constitution.md`

- **Loại / trạng thái: ** .md, 113 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`711fdcb21c2553631474d516b90810b367cc84cd5272f86baa838d44900d81f2`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Nguyên tắc bắt buộc: test-first, privacy, quality gate, dependency, convergence và kiến trúc.
- **Input: ** Quyết định quản trị + bối cảnh repo. **Output / quan hệ: ** Ràng buộc mọi spec/plan/task/implement. **Công đoạn: ** constitution/governance.
- **Nguồn: ** `L:.specify/memory/constitution.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/check-prerequisites.sh`

- **Loại / trạng thái: ** .sh, 243 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`13be175548848bd84e96a90cf9be87665c2e68603b2eaa3e19187e7ca8b4fcb0`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Kiểm spec/plan/tasks và trả available docs; paths-only không persist.
- **Input: ** Flags+common+feature context. **Output / quan hệ: ** JSON path/docs hoặc error; một số mode có thể persist feature. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/check-prerequisites.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/common.sh`

- **Loại / trạng thái: ** .sh, 926 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`fdfebd1274594eb3fbfccdf7968d5dd1243aaf244daf262d7c9d0c012c5d21a6`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Hàm tìm root/feature, JSONescape, invoke separator và template resolution.
- **Input: ** EnvSPECIFY_INIT_DIR/SPECIFY_FEATURE_DIRECTORY, feature.json, registry/templates. **Output / quan hệ: ** Path/template content; có nhánh persist feature.json. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/common.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/create-new-feature.sh`

- **Loại / trạng thái: ** .sh, 420 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`9f7a741d9766a6c1c5d5e44368f2c6bea6026b399ff6f0055870f760afdb8726`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Scaffoldfeature theo tham số, numbering/template và context.
- **Input: ** Description, shortname/number/env, template. **Output / quan hệ: ** Featurefolder/spec/context; đọc cờ trước chạy, không tự giả định branch. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/create-new-feature.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/resolve-template.sh`

- **Loại / trạng thái: ** .sh, 57 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`829e227096abc8bf0889889ec9f792f503ca5d395b7836a8a7eb739ee75214e7`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Trả template được resolve qua đúng override stack.
- **Input: ** Template name+common+config. **Output / quan hệ: ** TEMPLATE_CONTENT/JSON hoặc error, không sinh code. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/resolve-template.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/setup-plan.sh`

- **Loại / trạng thái: ** .sh, 85 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d0bd298c026446f3c63167130d65e49e4aa4485de6bef18bcdfd57b19aa0de96`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Đảm bảo thư mục và copy plan-template nếu plan chưa tồn tại.
- **Input: ** Feature context+plan-template+common. **Output / quan hệ: ** plan.md scaffold và JSON FEATURE_SPEC/IMPL_PLAN/FEATURE_DIR/BRANCH. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/setup-plan.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/scripts/bash/setup-tasks.sh`

- **Loại / trạng thái: ** .sh, 94 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`0350b2def158c4dc333cd888fc5a3b10785b3d5c2cf936f93e910242ea9d507d`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Đòi hỏi spec/plan và resolve template tasks.
- **Input: ** Feature context+spec+plan+template. **Output / quan hệ: ** JSON paths/AVAILABLE_DOCS/TASKS_TEMPLATE_CONTENT; agent mới điềntasks. **Công đoạn: ** tooling.
- **Nguồn: ** `L:.specify/scripts/bash/setup-tasks.sh:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/templates/checklist-template.md`

- **Loại / trạng thái: ** .md, 45 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`70bbc48e884fab372ffb09e83e78ff983e28b69caebf8cd9964a02b6836683ac`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Mẫu heading/placeholder của checklist-template.md.
- **Input: ** Template resolver/preset và feature context. **Output / quan hệ: ** Scaffold cho agent điền bằng thông tin xác minh. **Công đoạn: ** template.
- **Nguồn: ** `L:.specify/templates/checklist-template.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/templates/constitution-template.md`

- **Loại / trạng thái: ** .md, 50 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`ce7549540fa45543cca797a150201d868e64495fdff39dc38246fb17bd4024b3`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Mẫu heading/placeholder của constitution-template.md.
- **Input: ** Template resolver/preset và feature context. **Output / quan hệ: ** Scaffold cho agent điền bằng thông tin xác minh. **Công đoạn: ** template.
- **Nguồn: ** `L:.specify/templates/constitution-template.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/templates/plan-template.md`

- **Loại / trạng thái: ** .md, 113 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`a828ad6206526574ab3fc99be6d0154588cb1c9774c5919d71b81ab5b2dbffa0`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Mẫu heading/placeholder của plan-template.md.
- **Input: ** Template resolver/preset và feature context. **Output / quan hệ: ** Scaffold cho agent điền bằng thông tin xác minh. **Công đoạn: ** template.
- **Nguồn: ** `L:.specify/templates/plan-template.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/templates/spec-template.md`

- **Loại / trạng thái: ** .md, 131 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`3945437fc35cd30a5b2bf7beea680337c3516826d3efa5a6b92c4a7eca1ba28e`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Mẫu heading/placeholder của spec-template.md.
- **Input: ** Template resolver/preset và feature context. **Output / quan hệ: ** Scaffold cho agent điền bằng thông tin xác minh. **Công đoạn: ** template.
- **Nguồn: ** `L:.specify/templates/spec-template.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/templates/tasks-template.md`

- **Loại / trạng thái: ** .md, 252 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`b0f527d41e546af0c31903e04f9b20965b6b497b573792198f663a64ce128863`.
- **Nguồn tạo: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.
- **Mục đích / nội dung: ** Mẫu heading/placeholder của tasks-template.md.
- **Input: ** Template resolver/preset và feature context. **Output / quan hệ: ** Scaffold cho agent điền bằng thông tin xác minh. **Công đoạn: ** template.
- **Nguồn: ** `L:.specify/templates/tasks-template.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/workflows/speckit/workflow.yml`

- **Loại / trạng thái: ** .yml, 74 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`177761c5e7df28126beea043b5cb45aeaf7958090c022dc11ac71399422fcfbc`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Declarative specify→review-spec→plan→review-plan→tasks→implement; không chứng minh đã chạy.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/workflows/speckit/workflow.yml:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.specify/workflows/workflow-registry.json`

- **Loại / trạng thái: ** .json, 13 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`b7436c7adf47347673aed8212f6312b0a913cb69c3ee4c05a1d181198140cfc3`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Registry workflow bundled và version/timestamp.
- **Input: ** CLI init hoặc công cụ cấu hình. **Output / quan hệ: ** Config/hash/trạng thái cho script/agent. **Công đoạn: ** configuration.
- **Nguồn: ** `L:.specify/workflows/workflow-registry.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/roles/ba.md`

- **Loại / trạng thái: ** .md, 21 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`7f4cf78a73d6156a1f16eb30e5cb9bec12160eb3852865d8af82fe012fb436c4`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Vai trò BA: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản.
- **Input: ** Artifact và phạm vi vai trò. **Output / quan hệ: ** Deliverable/review theo vai trò. **Công đoạn: ** governance.
- **Nguồn: ** `L:.agents/roles/ba.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/roles/dev.md`

- **Loại / trạng thái: ** .md, 24 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d12e248505b2ff679885f8f9acdbca606a4dddabe8a205350dddaa6f9e036888`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Vai trò DEV: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản.
- **Input: ** Artifact và phạm vi vai trò. **Output / quan hệ: ** Deliverable/review theo vai trò. **Công đoạn: ** governance.
- **Nguồn: ** `L:.agents/roles/dev.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/roles/qc.md`

- **Loại / trạng thái: ** .md, 25 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`eecc87a32ebb18f11e03045ff60889e63e02fcbe126d806d114673a9ae980d91`.
- **Nguồn tạo: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.
- **Mục đích / nội dung: ** Vai trò QC: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản.
- **Input: ** Artifact và phạm vi vai trò. **Output / quan hệ: ** Deliverable/review theo vai trò. **Công đoạn: ** governance.
- **Nguồn: ** `L:.agents/roles/qc.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-analyze/SKILL.md`

- **Loại / trạng thái: ** .md, 61 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`51bcaae2ea2c45c9d16b60de1339631967296c0e62f96602eeb7e2bd49116702`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-analyze; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-analyze/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-analyze/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 259 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`0b3261b13cc33537f24b3e1f6d5320694c348302c385d0046dc6b958cf2db6cb`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-analyze; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-analyze/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-checklist/SKILL.md`

- **Loại / trạng thái: ** .md, 72 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`a7b49f2a30c58e249213b3ec983c3e8e94943dc00685f8f4cd4f4d3833f46117`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-checklist; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-checklist/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-checklist/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 383 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`7ac5cba31a27151a1a7b73f691bd478d42750ce2dd734701a07eb0e235ffbd94`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-checklist; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-checklist/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-clarify/SKILL.md`

- **Loại / trạng thái: ** .md, 67 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`0d2bfd97ab7d863782486537db68d276ec2abd4cdd1b5fd3bb70390068d1d065`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-clarify; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-clarify/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-clarify/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 291 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`7a06609c7b2ac43ed89a55d22f4bc1b8d712d8bfa48ea30a82f17258f9408f44`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-clarify; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-clarify/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-constitution/SKILL.md`

- **Loại / trạng thái: ** .md, 67 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`b86ad7684183586e5821c9b1b31e0f29bc357fef58a30ef78d1ab34ebd7c55b5`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-constitution; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-constitution/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-constitution/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 179 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`b2a6a979ef7511812b60cde4adb6f1c4a8b1b57314ea2f1861ebc3f4796bf377`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-constitution; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-constitution/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-converge/SKILL.md`

- **Loại / trạng thái: ** .md, 73 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`e82183e7a12785a908ec2af4d99e92ef69de8038ca22c7315ce749af74a075e3`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-converge; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-converge/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-converge/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 277 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`ba0b853dba470f414cdf9eae53200b8468bd639ecd92549a6d4e533af3da7521`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-converge; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-converge/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-implement/SKILL.md`

- **Loại / trạng thái: ** .md, 66 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`1db4c945ba2be96f53ffe16e6e08885678b7e4836f636cf604f2b86c93d79ac2`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-implement; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-implement/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-implement/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 226 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`848a5c9eff7b99e348927cbde6c35378de9fea3fd317941f58fa0b0b79301eec`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-implement; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-implement/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-plan/SKILL.md`

- **Loại / trạng thái: ** .md, 63 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`097ac64b81b189447f04dc6492fb388cb044e3b7bc5ccf8c1d4c53e17557682d`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-plan; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-plan/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-plan/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 166 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`db2406adfa50103fc04ca8109ac934cd715086fba64365fb404630a88c62bda5`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-plan; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-plan/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-specify/SKILL.md`

- **Loại / trạng thái: ** .md, 72 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`915b6156add23104e9ab7d9efc489a20c9106989f57ab30f6624d79d90b0ce2d`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-specify; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-specify/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-specify/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 345 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`a505028de7f6489878696d6656c7d057f3a66119ebb8c0cc82d69fabb7b344ff`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-specify; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-specify/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-tasks/SKILL.md`

- **Loại / trạng thái: ** .md, 73 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`f44b1ba58f3067335c24e442df8821db75b68af73fa3ca4f5a86ef3acfad98c0`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-tasks; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-tasks/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-tasks/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 215 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`1086d7885df1188d00e7d5eb4715e678b4340b893e8f24ae748d823b13599a56`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-tasks; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-tasks/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-taskstoissues/SKILL.md`

- **Loại / trạng thái: ** .md, 60 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`9f0faa9673af58378f788054943bf75a256decaa70e4e80d25593c8e717a6d2b`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Hướng dẫn tiếng Việt speckit-taskstoissues; tên/description/algorithm/limits/hooks.
- **Input: ** ARGUMENTS+feature context+constitution. **Output / quan hệ: ** Chỉ dẫn thực thi skill cho agent. **Công đoạn: ** skillinstruction.
- **Nguồn: ** `L:.agents/skills/speckit-taskstoissues/SKILL.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `.agents/skills/speckit-taskstoissues/references/workflow.en.md`

- **Loại / trạng thái: ** .md, 109 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`a349d410c180385215bf5180b13319bd8259199267af24917f4f4d0adcbb6ad2`.
- **Nguồn tạo: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.
- **Mục đích / nội dung: ** Workflow tiếng Anh tham chiếu của speckit-taskstoissues; thuật toán đầy đủ và hook.
- **Input: ** Userarguments+artifact. **Output / quan hệ: ** Quy tắc chi tiết bổ trợ SKILL.md. **Công đoạn: ** skill reference.
- **Nguồn: ** `L:.agents/skills/speckit-taskstoissues/references/workflow.en.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/README.md`

- **Loại / trạng thái: ** .md, 47 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`c65e81e6421b39ade1afea3b6117ede426ca9090ecb864173939e14a8946c998`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục.
- **Input: ** Artifact hiện có. **Output / quan hệ: ** Link tra cứu; không là acceptance. **Công đoạn: ** handover.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/README.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/checklists/requirements.md`

- **Loại / trạng thái: ** .md, 59 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`338bd36453563ee9ca8eb1c88a11d90b52e4f1fd9273f7eb258e58bbf4068248`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Checklist chất lượng yêu cầu và gate mixed-delivery được giữ mở.
- **Input: ** Spec/constitution + review. **Output / quan hệ: ** Trạng thái readiness, không runtime pass. **Công đoạn: ** specify/clarify.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/checklists/requirements.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/contracts/booking-api.md`

- **Loại / trạng thái: ** .md, 89 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`47117752517f0c6e0813245fffacf917398e65ff638a553711c870567afd1fc3`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** HTTP route, quyền, review/pay/cancel/retry và lỗi.
- **Input: ** Spec+data-model+plan. **Output / quan hệ: ** Hợp đồng client↔backend và test. **Công đoạn: ** plan/implement/verify.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/contracts/booking-api.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/contracts/storage.md`

- **Loại / trạng thái: ** .md, 107 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`1e87f9b2295c117ed1e8a5779e07b9aefb43678655a5cd4509520bcbde95b275`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Ownership persistence, transaction, retry, legacy, privacy, migration/restore.
- **Input: ** Data-model+spec+schema+source. **Output / quan hệ: ** Invariant lưu trữ cho Dev/QC. **Công đoạn: ** plan/implement/verify.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/contracts/storage.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/data-model.md`

- **Loại / trạng thái: ** .md, 37 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`76e8dc86ab97f832ab437d4e7ab692ad7d48dac17ae2e0b22b9b67692f343e39`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Entity/state/invariant để người viết code không tùy quyết nghiệp vụ.
- **Input: ** FR + research + existing schema. **Output / quan hệ: ** Ràng buộc cho contracts và model/service/test. **Công đoạn: ** plan design.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/data-model.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/plan.md`

- **Loại / trạng thái: ** .md, 81 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d3b37a8fd5bde4c2125a3e10abffba1753849ad32d16bcde6519b303e342883d`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** HOW: bối cảnh kỹ thuật, constitution check, thiết kế và xác minh.
- **Input: ** Spec đã rõ + constitution + repo. **Output / quan hệ: ** Thiết kế cho data-model/contracts/tasks. **Công đoạn: ** plan.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/plan.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/quickstart.md`

- **Loại / trạng thái: ** .md, 33 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`8477921484b7912bfd435607b6ff5bfccf177c10e1f5c88770bf066b52900140`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Cách setup/chạy và kiểm chứng, expected outcomes, giới hạn.
- **Input: ** Plan/contracts + môi trường/fixture. **Output / quan hệ: ** Quy trình tái lập cho Dev/QC. **Công đoạn: ** plan/verify/handover.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/quickstart.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/research.md`

- **Loại / trạng thái: ** .md, 62 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`0a7d0ed7081179683147e981c0836f459a8073bc95e677af0910b244351c9baa`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Decision/rationale/alternatives để giải quyết bất định trước thiết kế.
- **Input: ** Điểm chưa rõ, constraint và khảo sát source. **Output / quan hệ: ** Quyết định kỹ thuật được plan sử dụng. **Công đoạn: ** plan research.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/research.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/spec.md`

- **Loại / trạng thái: ** .md, 1439 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`29f5faf77de265e9efde28013fcb6986b6ede4afd47aa3865efcf32b9b6718c9`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** WHAT/WHO/WHY; user stories, FR, acceptance và clarification.
- **Input: ** Mô tả người dùng + constitution + quyết định được chấp nhận. **Output / quan hệ: ** Yêu cầu ổn định cho plan/checklist/tasks. **Công đoạn: ** specify/clarify.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/spec.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/001-travelai-cross-platform/tasks.md`

- **Loại / trạng thái: ** .md, 131 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`527764baa74cb83d45587f6982c78564ac74259732d7253af9bb442cd686ae39`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Task ID, phase, FR/story, dependency và DoD.
- **Input: ** Spec+plan+model+contract+research. **Output / quan hệ: ** Đơn vị triển khai và evidence cần thu. **Công đoạn: ** tasks/implement/converge.
- **Nguồn: ** `L:specs/001-travelai-cross-platform/tasks.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/README.md`

- **Loại / trạng thái: ** .md, 39 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`d80de8ccda9f8614d34f0d83edfa57517685882d7a771fcc1dae43815eaa1dd2`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục.
- **Input: ** Artifact hiện có. **Output / quan hệ: ** Link tra cứu; không là acceptance. **Công đoạn: ** handover.
- **Nguồn: ** `L:specs/002-cinematic-3d/README.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/asset-manifest.draft.json`

- **Loại / trạng thái: ** .json, 30 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`f9db86cd1455686e33635a8fa5141d52c13570805ee7adf501540ae7606ed267`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Danh sách as set nghiên cứu bị quarantine; license/identity chưa xác minh.
- **Input: ** Sketchfabcandidate. **Output / quan hệ: ** Draft chưa đủ điều kiện phá thành. **Công đoạn: ** research/licensegate.
- **Nguồn: ** `L:specs/002-cinematic-3d/asset-manifest.draft.json:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/audit.md`

- **Loại / trạng thái: ** .md, 50 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`ff7e57948e70ef938dcfa317253f28ab4dd43d1c0bb67aacf06c78b1475e3380`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Bối cảnh repo trước tính năng 002, source boundaries và test baseline ghi nhận.
- **Input: ** Working tree trước thiết kế 002. **Output / quan hệ: ** Dữ kiện cho spec/plan; không bảo chứng hiện tại. **Công đoạn: ** discovery.
- **Nguồn: ** `L:specs/002-cinematic-3d/audit.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/checklists/requirements.md`

- **Loại / trạng thái: ** .md, 40 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`fd76b100f7fe587d7b0d8ae89198e0eeefdc024372afe8facf08fe898c7c060e`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Checklist chất lượng yêu cầu và gate mixed-delivery được giữ mở.
- **Input: ** Spec/constitution + review. **Output / quan hệ: ** Trạng thái readiness, không runtime pass. **Công đoạn: ** specify/clarify.
- **Nguồn: ** `L:specs/002-cinematic-3d/checklists/requirements.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/checklists/ux-quality.md`

- **Loại / trạng thái: ** .md, 45 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`eaeef1afd8c1278af569b5bc9376e2a523e120c0f302e9ab6dc37ed69828896a`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** 30 câu hỏi kiểm độ rõ/đủ của yêu cầu UX.
- **Input: ** UX spec/contracts. **Output / quan hệ: ** Reviewer checklist; chưa tick không tự coi PASS. **Công đoạn: ** checklist/review.
- **Nguồn: ** `L:specs/002-cinematic-3d/checklists/ux-quality.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/contracts/navigation.md`

- **Loại / trạng thái: ** .md, 42 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`4273effe2e49914bf2780edaa9d83b8a168af900a546db58cf7802bb61880214`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Route/deep link/tab mapping và auth return, giữ URL.
- **Input: ** UXFR+route cũ. **Output / quan hệ: ** Hợp đồng router/navigation tests. **Công đoạn: ** plan/UX verify.
- **Nguồn: ** `L:specs/002-cinematic-3d/contracts/navigation.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/contracts/storage.md`

- **Loại / trạng thái: ** .md, 24 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`5e6c517f09573191afa7dbca3d16efc8468f4a3309a3b68a9d21576a99b89db1`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Ownership persistence, transaction, retry, legacy, privacy, migration/restore.
- **Input: ** Data-model+spec+schema+source. **Output / quan hệ: ** Invariant lưu trữ cho Dev/QC. **Công đoạn: ** plan/implement/verify.
- **Nguồn: ** `L:specs/002-cinematic-3d/contracts/storage.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/contracts/ui-interactions.md`

- **Loại / trạng thái: ** .md, 39 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`6facb11c1e02bcaf13e6787a74cde8f27a075cad3ddcc797e2173eeabeb4e9ae`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Scroll/press/menu/reduced motion/focus và nguồn trạng thái thật.
- **Input: ** UXFR+design decisions. **Output / quan hệ: ** Hành vi UI và test case. **Công đoạn: ** plan/UX verify.
- **Nguồn: ** `L:specs/002-cinematic-3d/contracts/ui-interactions.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/data-model.md`

- **Loại / trạng thái: ** .md, 53 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`ff0ae346911bd2c18b5ff919fe404996d54d2697e436123649df530457fee469`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Entity/state/invariant để người viết code không tùy quyết nghiệp vụ.
- **Input: ** FR + research + existing schema. **Output / quan hệ: ** Ràng buộc cho contracts và model/service/test. **Công đoạn: ** plan design.
- **Nguồn: ** `L:specs/002-cinematic-3d/data-model.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/plan.md`

- **Loại / trạng thái: ** .md, 77 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`b3459339724f51097bd90d78f8eec476e5b4995dd61638d3de092047c009ddee`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** HOW: bối cảnh kỹ thuật, constitution check, thiết kế và xác minh.
- **Input: ** Spec đã rõ + constitution + repo. **Output / quan hệ: ** Thiết kế cho data-model/contracts/tasks. **Công đoạn: ** plan.
- **Nguồn: ** `L:specs/002-cinematic-3d/plan.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/quickstart.md`

- **Loại / trạng thái: ** .md, 63 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`9f5b3ab9c5d3c61121c0cdfdc83605f574b9092e98c68404cccf8f272a6a3b47`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Cách setup/chạy và kiểm chứng, expected outcomes, giới hạn.
- **Input: ** Plan/contracts + môi trường/fixture. **Output / quan hệ: ** Quy trình tái lập cho Dev/QC. **Công đoạn: ** plan/verify/handover.
- **Nguồn: ** `L:specs/002-cinematic-3d/quickstart.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/research.md`

- **Loại / trạng thái: ** .md, 60 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`6b44519b5ebb3de9012defba21e0213750dfab194fb484d2674bbcf761b553f1`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Decision/rationale/alternatives để giải quyết bất định trước thiết kế.
- **Input: ** Điểm chưa rõ, constraint và khảo sát source. **Output / quan hệ: ** Quyết định kỹ thuật được plan sử dụng. **Công đoạn: ** plan research.
- **Nguồn: ** `L:specs/002-cinematic-3d/research.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/review-package.md`

- **Loại / trạng thái: ** .md, 137 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`6dddb2a36f1cc29df2d351ed06416e1ad56afb3d2ab983c36255eb1c16f7a821`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Gói review phương án 3 D/token/native và approval boundary.
- **Input: ** Audit/research/spec. **Output / quan hệ: ** Quyết định review và việc cần làm rõ. **Công đoạn: ** review-plan.
- **Nguồn: ** `L:specs/002-cinematic-3d/review-package.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/spec.md`

- **Loại / trạng thái: ** .md, 73 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`f822c8b1dfdef5e6365ceac6e1b4575839227d28ad92f7a5a0fd304b6103d322`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** WHAT/WHO/WHY; user stories, FR, acceptance và clarification.
- **Input: ** Mô tả người dùng + constitution + quyết định được chấp nhận. **Output / quan hệ: ** Yêu cầu ổn định cho plan/checklist/tasks. **Công đoạn: ** specify/clarify.
- **Nguồn: ** `L:specs/002-cinematic-3d/spec.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/tasks.md`

- **Loại / trạng thái: ** .md, 84 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`3be59423be4f039b816923ea64458541a332df9ce417cd0daabfe665a5eb1a7a`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Task ID, phase, FR/story, dependency và DoD.
- **Input: ** Spec+plan+model+contract+research. **Output / quan hệ: ** Đơn vị triển khai và evidence cần thu. **Công đoạn: ** tasks/implement/converge.
- **Nguồn: ** `L:specs/002-cinematic-3d/tasks.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/002-cinematic-3d/ux-review.md`

- **Loại / trạng thái: ** .md, 115 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`03ba9c9905b4a5e88df5ae190c94dd689b3fccac89a6e667aecb353aedb57026`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Phân tích UX/scroll/tab/dropdown và protocolmetric.
- **Input: ** Source+UX request+platform references. **Output / quan hệ: ** Đề xuất/bằng chứng còn thiếu cho plan. **Công đoạn: ** research/review.
- **Nguồn: ** `L:specs/002-cinematic-3d/ux-review.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

### `specs/README.md`

- **Loại / trạng thái: ** .md, 77 dòng; VERIFIED tồn tại working tree L. HashSHA 256:`872713c33109d2f9684c97f4515e09951063776de959704bdaeabefc0e426dbe`.
- **Nguồn tạo: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.
- **Mục đích / nội dung: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục.
- **Input: ** Artifact hiện có. **Output / quan hệ: ** Link tra cứu; không là acceptance. **Công đoạn: ** handover.
- **Nguồn: ** `L:specs/README.md:1`. Heading/giải thích Markdown chi tiết ở 07; skill ở phần sau.

## Từng skill thực tế: cách gọi và ranh giới

### `speckit-constitution`

1. **Nhiệm vụ: ** Đặt/sửa nguyên tắc.
2. **Khi gọi: ** Yêu cầu quản trị+repo+constitution cũ đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-constitution <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-constitution/SKILL.md` và làm bước tương ứng. Slash`/speckit.constitution` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Yêu cầu quản trị+repo+constitution cũ.
5. **Script/tool: ** `resolve-template.sh constitution-template --json`.
6. **Đọc: ** constitution hiện tại, template, ngữ cảnh repo.
7. **Tạo/sửa: ** Chỉ constitution.md.
8. **Hoàn thành: ** Đúng version/date, nguyên tắcMUSTrõ, không placeholder bị bỏ qua.
9. **Kiểm kết quả: ** Kiểm semantic version, governance, phạm vi sửa; không code.
10. **Lỗi hay gặp: ** Tự đổi constitution để vượt gate.
11. **Liên hệ quản trị: ** Policy/quality governance.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-constitution/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-specify`

1. **Nhiệm vụ: ** Tạo WHAT/WHO/WHY.
2. **Khi gọi: ** Mô tả tính năng, các constraint và decisions đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-specify <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-specify/SKILL.md` và làm bước tương ứng. Slash`/speckit.specify` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Mô tả tính năng, các constraint và decisions.
5. **Script/tool: ** `Template resolver;con trỏfeature/numbering;khôngmặcđịnhscriptbranch`.
6. **Đọc: ** Constitution, spec-template, source bối cảnh.
7. **Tạo/sửa: ** Feature/spec.md, checklists/requirements.md, feature.json.
8. **Hoàn thành: ** FR/US/ACrõ, scope edge case, checklist trung thực.
9. **Kiểm kết quả: ** Kiểm ID/acceptance/clarifications/feature đúng.
10. **Lỗi hay gặp: ** Nhầm WHAT/HOW, tạo spec nhầm 002, ghi đè feature.
11. **Liên hệ quản trị: ** Requirements/scope.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-specify/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-clarify`

1. **Nhiệm vụ: ** Giải quyết mơ hồ.
2. **Khi gọi: ** Spec hiện tại và quyết định ảnh hưởng scope/test đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-clarify <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-clarify/SKILL.md` và làm bước tương ứng. Slash`/speckit.clarify` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Spec hiện tại và quyết định ảnh hưởng scope/test.
5. **Script/tool: ** `check-prerequisites.sh --json --paths-only`.
6. **Đọc: ** Constitution, spec, checklist.
7. **Tạo/sửa: ** Clarifications và nghiệp vụ trong spec; checklist tích hợp.
8. **Hoàn thành: ** Tốiđa 5 câu, từng câu được trả lời và tích hợp.
9. **Kiểm kết quả: ** Đọc mục tác động không chỉQ&A; không mâu thuẫn.
10. **Lỗi hay gặp: ** Tự bịa user approval, xóa marker thay cho quyết định.
11. **Liên hệ quản trị: ** Risk/decision log/change.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-clarify/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-plan`

1. **Nhiệm vụ: ** LậpHOW/thiết kế.
2. **Khi gọi: ** Spec đã rõ, source/constitution đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-plan <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-plan/SKILL.md` và làm bước tương ứng. Slash`/speckit.plan` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Spec đã rõ, source/constitution.
5. **Script/tool: ** `setup-plan.sh --json`.
6. **Đọc: ** Spec, constitution, existing code/template.
7. **Tạo/sửa: ** plan, research, data-model, contracts, quickstart.
8. **Hoàn thành: ** Constitution check trước và sau; research giải quyết blocker.
9. **Kiểm kết quả: ** Đốich iếuFR/platform/transaction và test strategy.
10. **Lỗi hay gặp: ** ĐểNEEDS CLARIFICATION nhưng vẫn code.
11. **Liên hệ quản trị: ** Technical planning/risk.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-plan/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-checklist`

1. **Nhiệm vụ: ** Đánh giá chất lượng yêu cầu.
2. **Khi gọi: ** Domain/scope/reviewer context đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-checklist <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-checklist/SKILL.md` và làm bước tương ứng. Slash`/speckit.checklist` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Domain/scope/reviewer context.
5. **Script/tool: ** `check-prerequisites.sh --json --template checklist-template`.
6. **Đọc: ** Spec/plan/tasks/constitution/template.
7. **Tạo/sửa: ** checklists/<domain>.md, append nếu tồn tại.
8. **Hoàn thành: ** Câu hỏi rõ/đủ/nhất quán, ≥80% có trace/gap.
9. **Kiểm kết quả: ** Không nhầm câu hỏi spec với test app; không tự tick reviewer.
10. **Lỗi hay gặp: ** Checklist toàn dấu x nhưng không có runtime evidence.
11. **Liên hệ quản trị: ** QA/review readiness.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-checklist/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-tasks`

1. **Nhiệm vụ: ** Phân việc theo dependency.
2. **Khi gọi: ** Spec+plan+artifact design đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-tasks <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-tasks/SKILL.md` và làm bước tương ứng. Slash`/speckit.tasks` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Spec+plan+artifact design.
5. **Script/tool: ** `setup-tasks.sh --json`.
6. **Đọc: ** Spec, plan, constitution, model/contracts/research/quickstart.
7. **Tạo/sửa: ** tasks.md.
8. **Hoàn thành: ** TaskID/path/FR/US/dependency/DoD và test-first.
9. **Kiểm kết quả: ** Coverage FR và graph; [P]chỉ việc độc lập khác file.
10. **Lỗi hay gặp: ** Dùng[P]bỏ dependency hoặc bỏ test.
11. **Liên hệ quản trị: ** WBS/backlog/execution plan.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-tasks/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-analyze`

1. **Nhiệm vụ: ** Review nhất quán chỉ đọc.
2. **Khi gọi: ** Spec+plan+tasks đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-analyze <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-analyze/SKILL.md` và làm bước tương ứng. Slash`/speckit.analyze` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Spec+plan+tasks.
5. **Script/tool: ** `check-prerequisites.sh --json --require-spec --require-tasks --include-tasks`.
6. **Đọc: ** Constitution, spec, plan, tasks, checklist liên quan.
7. **Tạo/sửa: ** Báo cáo trong chat; không sửa file.
8. **Hoàn thành: ** FindingsID/severity/source/coverage; MUSTviolationCRITICAL.
9. **Kiểm kết quả: ** Kiểm FR không task, task không FR, ambiguity, contradiction.
10. **Lỗi hay gặp: ** Tự sửa spec/code, làm analyze mà suy runtime PASS.
11. **Liên hệ quản trị: ** Quality gate/traceability.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-analyze/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-implement`

1. **Nhiệm vụ: ** Thực thi task được phép.
2. **Khi gọi: ** Plan/tasks+sự ủy quyền hợp lệ đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-implement <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-implement/SKILL.md` và làm bước tương ứng. Slash`/speckit.implement` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Plan/tasks+sự ủy quyền hợp lệ.
5. **Script/tool: ** `check-prerequisites.sh --json --require-tasks --include-tasks;testtoolsphùhợp`.
6. **Đọc: ** Tasks, plan, constitution, model/contracts/research/quickstart, AGENTS.
7. **Tạo/sửa: ** Code/tests/doc liên quan và task status có bằng chứng.
8. **Hoàn thành: ** Gate hợp lệ, test/DoD/ACđủ; fail giữ mở.
9. **Kiểm kết quả: ** Test trước hành vi, chạy sau task, review diff và regression.
10. **Lỗi hay gặp: ** Tự tick để vượt gate, cố tick x khi NOT RUN.
11. **Liên hệ quản trị: ** Execution/QC/progress.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-implement/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-converge`

1. **Nhiệm vụ: ** So source với ý định, tìm gap.
2. **Khi gọi: ** Đã có tasks đầy đủ và implement đã chạy đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-converge <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-converge/SKILL.md` và làm bước tương ứng. Slash`/speckit.converge` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Đã có tasks đầy đủ và implement đã chạy.
5. **Script/tool: ** `check-prerequisites.sh --json --require-spec --require-tasks --include-tasks`.
6. **Đọc: ** Spec, plan, tasks, constitution và source đúng scope.
7. **Tạo/sửa: ** Chỉ append Phase N: Convergence và new tasks; không sửa code.
8. **Hoàn thành: ** Findingsmissing/partial/contradicts/unrequested; không duplicate task mở.
9. **Kiểm kết quả: ** Không gap thì tasks byte unchanged; TravelAI vẫn cần current test evidence.
10. **Lỗi hay gặp: ** Gọi CONVERGED chỉ vì source đủ/build pass.
11. **Liên hệ quản trị: ** Monitoring/gap remediation.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-converge/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

### `speckit-taskstoissues`

1. **Nhiệm vụ: ** Chuyển tasks thành issue khi được yêu cầu.
2. **Khi gọi: ** Tasks+GitHubremote+quyền tạo issue đã sẵn sàng và phạm vi task cho phép.
3. **Cách gọi theo integration local: ** `$speckit-taskstoissues <yêu cầu>` hoặc yêu cầu agent đọc `.agents/skills/speckit-taskstoissues/SKILL.md` và làm bước tương ứng. Slash`/speckit.taskstoissues` chỉ là ký pháp integration khác; không khẳng định mọi UI đều đăng ký.
4. **Input bắt buộc: ** Tasks+GitHubremote+quyền tạo issue.
5. **Script/tool: ** `check-prerequisites.sh --json --require-tasks --include-tasks;gitremote;GitHubMCP`.
6. **Đọc: ** Tasks, constitution, existing issues open và closed.
7. **Tạo/sửa: ** Issue GitHub đúng repo, chống trùng ID.
8. **Hoàn thành: ** Đúng remote, phân trang đủ, report link/skipped/errors.
9. **Kiểm kết quả: ** RegexT\d{3, }, re run không trùng.
10. **Lỗi hay gặp: ** Tạo issue nhầm origin repo cá nhân hoặc tự tạo khi đang review.
11. **Liên hệ quản trị: ** Work tracking/assignment.
12. **Provenance / nguồn: ** `L:.agents/skills/speckit-taskstoissues/SKILL.md:1`; bản Việt đã đọc toàn bộ.Bản`references/workflow.en.md`là workflow bổ trợ được giữ trong repo; đọc toàn bộ bản này bắt buộc khi thực thi skill.Nhiệm vụ audit không gọi các workflow để sửa artifact gốc.

## Phân biệt official, tùy biến và workflow nhóm

Mười skill đều được manifest codex cài 1.0.6 liệt kê; front matter tự ghi author github-spec-kit/source templates/commands. Upstream converge đã đọc trực tiếp, có thật. **Chưa so byte với tag 1.0.6 upstream cho 9 skill còn lại**, không gọi toàn bộ bản Việt là nguyên bản chính thức. AGENTS và role BA/Dev/QC là cách TravelAI điều phối từ cùng agent theo vai trò tuần tự; không là 3 agent process hoặc app RBAC.

Hook trước/sau được mỗi skill mô tả; `.specify/extensions.yml` không có trong cây. Không có bằng chứng runtime HookExecutor đã chạy. YAML workflow bundled chỉ có specify→review-spec→plan→review-plan→tasks→implement; chuỗi 10 bước được người dùng yêu cầu là khung học mở rộng, cần phân biệt khỏi lịch sử thực tế.
