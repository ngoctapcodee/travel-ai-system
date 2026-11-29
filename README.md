# TravelAI System

[Hướng dẫn cài đặt và chạy bằng tiếng Việt](HUONG_DAN_CHAY.md) · [Handoff guide for Duc](HANDOFF.md)

TravelAI is a cross-platform Vietnam travel application built on one **Expo / React Native** codebase (`apps/mobile`) for Web, Android, and iOS, backed by a **Spring Boot + PostgreSQL** API (`backend`) and a **FastAPI** computer-vision service (`ai-service`). It features the interactive **Hội An Hero Journey** (`<DestinationFrames>`), a unified warm Hội An light/dark design system across all routes, landmark recognition, AI itinerary planning, community feed, simulated bookings, and subscriptions/sponsored placements.

## Folder Map

```text
travel-ai-system/
├── apps/mobile/
│   ├── src/
│   │   ├── app/                  # Expo Router screens (+html.tsx, _layout.tsx, tabs, booking, destination, admin)
│   │   ├── components/           # Shared UI (ui.tsx, DestinationFrames*.tsx, catalog, admin, monetization)
│   │   ├── context/              # Auth, membership, and live light/dark ThemeModeProvider (theme.tsx)
│   │   ├── hero-journey/         # Hero & DestinationFrames engine (WebGL dual polaroid, Lenis, GSAP, drawer, quality)
│   │   ├── screens/              # Landmark recognition screen (/detection)
│   │   ├── services/             # API client, hero-sync, theme-tokens, landmark-media, monetization helpers
│   │   └── styles/               # Single design-token stylesheet (travelai-tokens.css)
│   ├── public/images/            # Local verified destination, landmark, culture, and responsive WebP (opt/) assets
│   ├── scripts/check-images.mjs  # Asset integrity check (npm run check:images)
│   ├── tests/                    # Node unit tests & Jest component tests
│   └── e2e/                      # Playwright end-to-end specs (including hero-sync.spec.ts)
├── backend/                      # Spring Boot REST/WebSocket API + additive SQL migrations (src/main/resources/db/)
├── ai-service/                   # FastAPI landmark recognition service (ONNX / Google Cloud Vision)
├── scripts/                      # Local dev orchestration (dev.sh), DB/encryption helpers, model download
├── .env.example                  # Environment variable template (placeholders only)
├── README.md                     # This guide
└── HANDOFF.md                    # Integration and handoff notes for Duc
```

## How to Run

### Prerequisites
- Node.js `>= 22.18`, npm
- PostgreSQL running on `localhost:5432` (database `travel_ai`)
- Java (JDK 21+) & Maven (`mvn`) for Spring Boot
- Python `3.10+` with `ai-service` dependencies (optional if only running web UI + tests)

### 1. Configure environment variables
Copy `.env.example` into your local environment (do **not** commit `.env*` files):

```bash
cp .env.example .env
# Export SPRING_DATASOURCE_USERNAME and SPRING_DATASOURCE_PASSWORD before starting the backend
```

### 2. Install & start the full local stack (Web)
```bash
npm --prefix apps/mobile ci
npm run dev:web
# Starts/reuses Spring Boot (:8080), FastAPI AI service (:8000), and Expo Web (:8084)
```

For mobile devices on LAN:
```bash
npm run dev
```

Override API endpoints when using custom hosts or tunnels:
```bash
EXPO_PUBLIC_API_URL=https://your-backend.example/api \
EXPO_PUBLIC_AI_API_URL=https://your-ai.example \
npm --prefix apps/mobile start
```

### 3. Run build & tests
```bash
cd apps/mobile
npm run check:images
npm run typecheck
npm run lint
npm test
npm run test:components
npx expo export --platform web
```

Hero Playwright E2E (requires local server running on `:8084`):
```bash
cd apps/mobile
UX_TEST_URL=http://127.0.0.1:8084 npx playwright test e2e/hero-sync.spec.ts
```

Backend & AI tests:
```bash
scripts/test-backend.sh
python3 -m unittest discover -s ai-service/tests -v
```

## Hero URLs & Query Flags

| URL / Flag | Behavior |
|---|---|
| `/` | Homepage with interactive Hội An Hero Journey (pinned multi-destination stage + seamless fade into main services) |
| `/?skipIntro=1` | Skip circular intro reveal and open directly into the interactive hero stage |
| `/?dest=hoi-an&spot=chua-cau` | Deep-link directly to a destination (`hoi-an`, `hue`, `ha-giang`, etc.) and open a landmark or dish card (`chua-cau`, `bun-bo-hue`, etc.) |
| `/destination/hoi-an` | Destination detail page rendering the shared `<DestinationFrames mode="page" />` component |
| `?quality=low\|medium\|high` | Override adaptive rendering quality (`low` forces flat-DOM frames + disables backdrop blur/parallax/petals; `medium` caps DPR/particles; `high` enables full desktop WebGL + radial wipe) |
| `?auto=1` | Auto-start the guided hero showcase tour after intro/ready |
| `?flat=1` | Force the flat-DOM polaroid rail engine instead of WebGL (useful for low-GPU environments or testing) |

## Included vs. Not Included

**Included in this repository:**
- Complete Expo/React Native Web & Mobile frontend (`apps/mobile`) with unified Hội An light/dark tokens (`data-theme="light|dark"`), `<DestinationFrames>`, `/explore`, `/destination/[id]`, `/detection`, `/feed`, `/profile`, `/booking/*`, `/subscriptions`, `/admin`, `/login`.
- Spring Boot backend (`backend/`) with additive hero place metadata (`016_hero_places_metadata.sql`) and verified local destination image mappings.
- FastAPI AI service source (`ai-service/`) and unit/component/E2E tests.
- Local verified destination/landmark/cuisine images and responsive WebP sets (`apps/mobile/public/images/`).

**Not included (excluded by `.gitignore`):**
- Private secrets, `.env*` files, `backend/.secrets/message.key`, `service-account.json`, keystores (`*.keystore`, `*.jks`).
- Large ONNX/ML weights (`ai-service/models/landmark_classifier.onnx`, ~77 MB) — provision locally with `python3 scripts/download-landmark-model.py`.
- Build outputs and local caches (`node_modules/`, `dist/`, `build/`, `.expo/`, `target/`, `.venv/`).
