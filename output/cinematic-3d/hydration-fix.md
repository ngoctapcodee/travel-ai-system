# Hydration #418 correction — 2026-11-22

Web scope, no domain/3D expansion or deployment. Runtime investigation identified two real causes:

1. AppShell brand condition used `width >=420` before hydration. SSR omitted brand Text; first desktop client render inserted it. React development diff showed Link→Pressable→Text with an extra div. Existing useHydrated now guards the width branch.
2. Expo vector icons initialize fontIsLoaded from a mutable asynchronous font cache and render empty Text when false. Deferred tab/Home components could hydrate after header font loading, adding glyph/style/class absent from SSR. Development diff identified TabIcon→Ionicons. Production-only remaining stack identified Home CTA Link→Icon under MotionEntry, with the same cause. A fixed-size Web HydrationSafeIonicon slot now defers only glyph creation until the existing hydration snapshot commits; Home, PinUI, Footer and TabIcon use it. Native adapter is an unchanged Ionicons alias.

Async authenticated data was tested with a delayed synthetic response. Its initial auth/loading markup was stable; it was not the cause. WebGL is created only after explicit open; cold non-POC route and Home reproduced the error before viewer initialization, ruling out Three.js. No suppressHydrationWarning, filtering of new errors, global SSR disable, M2 changes, renderer edits or business changes. Earlier POC test allowance for #418 was removed.

Files: src/app/_layout.tsx; src/app/(tabs)/index.tsx; src/components/{tab-icon.tsx,pin-ui/index.tsx,footer.tsx,hydration-safe-icon.tsx,hydration-safe-icon.web.tsx}; e2e/hydration.spec.ts; e2e/landmark-poc.spec.ts; tasks and output evidence. Application paths are relative to apps/mobile. No package changes in this correction.

Evidence: production component stack was captured using an isolated no-minify diagnostic export with a temporary React default recoverable-error logging hook; a finally block immediately restored node_modules. The final export uses the original React package, no diagnostic hook or suppression. Development mismatch fragments were captured before an environment reset removed earlier /tmp logs; retained production stack and fresh final test logs are linked below.

Verification on final production SSR export: lint/typecheck PASS; portable28/28 PASS; components/navigation16/16 PASS; Chromium25/25 PASS. New cold-load cases cover1280/420/390 widths, Home, /destination/101, /destination/14; authenticated async data and explicit WebGL open also show zero hydration/page errors. Existing M2 once/focus/reduced/no-observer/scroll, navigation and POC lifecycle/fallback tests pass. Web production export and git diff --check PASS. One intermediate suite failed because a reset removed preview/tmp; that connection-refused run was infrastructure, not reported as application PASS. Earlier partial fixes still failed Home production and were not accepted.

[Production stack before](hydration-evidence/production-stack-before.txt) · [Browser25after](hydration-evidence/browser-after.txt) · [Checks](hydration-evidence/checks-after.txt) · [Components](hydration-evidence/components-after.txt).

Prior native-device, full heap/GPU memory and performance-measurement gaps remain unchanged. No claim of complete cross-platform convergence. No online deployment or Phase C–F continuation.
