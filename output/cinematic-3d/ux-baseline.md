# PhaseA baseline —2026-11-22

Actual Git branch feature/travelai-v2; dirty local work preserved via hash snapshot at /tmp/travelai-phase-a-before.json and scope diff in phase-a-evidence/source-state.json. Secret-free runnable client archive /tmp/travelai-phase-a-baseline/client-source.tgz; Web production export /tmp/travelai-phase-a-baseline/web. Do not confuse with unchanged public preview /tmp/travelai-online-web.

Before source changes: npm run check PASS (lint/typecheck,28/28tests). New tests after compatible harness: root perspective/pointer handlers/scroll handler failures; browser baseline2/2FAIL with global matrix3d and AI heading transform. Harness startup errors were fixed separately, not counted as intended behavior failures.

Exploratory profile: Chromium159.0.8154.6 headless Linux1280x800,12synthetic places without images,3trials×3seconds scripted native-scroll container scrollTop; same script/build config/API fixture for both versions. Raw files in phase-a-evidence. This is shorter than planned release-device protocol and may overlap other test activity: not controlled production benchmarking. Native physical devices, GPU and UI-thread counters unavailable. rAF intervals are a proxy, not display FPS or true dropped frames. JS heap reading coarse, not process/GPU/native memory. No proven real-device improvement.
