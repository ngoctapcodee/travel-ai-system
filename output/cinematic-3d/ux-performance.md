# PhaseA exploratory before/after —2026-11-22

Median of3short headless Web trials; [baseline/protocol limits](ux-baseline.md), [raw before](phase-a-evidence/before-profile.json), [raw after](phase-a-evidence/after-profile.json), [replay script](phase-a-evidence/profile.cjs).

| Metric | Before | After |
| --- | --- | --- |
| rAF-estimated rate (not physical FPS) |60.002/s |60.002/s |
| p95 rAF interval |16.8ms |16.7ms |
| rAF intervals>33.3ms (not true frame drops) |0 |0 |
| Long tasks observed |0 |0 |
| CDP JS TaskDuration per3s trial |0.45249s |0.124s |
| Approx usedJSHeapSize |33.1MB |18.2MB |

Only exploratory observations; timing/heap differences do not prove causal production/native improvement. No claim of higher FPS. GPU, UI-thread responsiveness, process memory, navigation latency and physical iOS/Android measurements NOT MEASURED. Native exports PASS do not establish these metrics. PhaseB navigation not implemented. Full device-controlled profiling remains required before platform acceptance.


G1 scoped correction (2026-11-22): [Motion Gap audit, implementation and evidence](ux-motion-gap.md), UX-G1-001–004 / T037–T042. Web section/hover acceptance verified; native device acceptance and performance measurements remain unverified. No Phase C–F/deployment.
