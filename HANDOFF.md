# Handoff Guide for Duc

This repository (`https://github.com/ngoctapcodee/travel-ai-system.git`) contains the synced **Hội An Hero Journey**, shared **`<DestinationFrames>`**, and **unified warm Hội An Light/Dark Design System** integrated cleanly alongside your `feat/wbs-1.5.1-subscriptions-and-ads` monetization features.

## 1. Exact Clone & Run Commands

```bash
git clone https://github.com/ngoctapcodee/travel-ai-system.git
cd travel-ai-system
npm --prefix apps/mobile ci
```

Run tests and web build without needing a live database:
```bash
cd apps/mobile
npm run check:images
npm run typecheck
npm run lint
npm test
npm run test:components
npx expo export --platform web
```

Run the full local stack (PostgreSQL on `:5432` + Spring Boot `:8080` + FastAPI `:8000` + Expo Web `:8084`):
```bash
cp .env.example .env
# Set SPRING_DATASOURCE_USERNAME and SPRING_DATASOURCE_PASSWORD in your shell
npm run dev:web
```

Verify the hero E2E suite once `npm run dev:web` is up:
```bash
cd apps/mobile
UX_TEST_URL=http://127.0.0.1:8084 npx playwright test e2e/hero-sync.spec.ts
```

## 2. Folders & Files Owned by Ngoc

- `apps/mobile/src/hero-journey/` — Shared dual-polaroid WebGL + flat-DOM engine (`destination-frames.js`, `frames3d.js`, `journey.js`, `detail.js`, `petals.js`, `quality.js`, `site-lenis.js`, `images.js`, `style.css`, `data.js`).
- `apps/mobile/src/components/DestinationFrames.tsx` & `DestinationFrames.web.tsx` — Single reusable component powering both `/` (`mode="hero"`) and `/destination/[id]` (`mode="page"`).
- `apps/mobile/src/components/HomepageHeroJourney.tsx` & `HomepageHeroJourney.web.tsx` — Thin homepage wrapper around `<DestinationFrames mode="hero" />`.
- `apps/mobile/src/styles/travelai-tokens.css` & `apps/mobile/src/services/theme-tokens.ts` & `apps/mobile/src/context/theme.tsx` & `apps/mobile/src/app/+html.tsx` — Single light/dark token source, pre-paint `data-theme` bootstrap, and `useTheme()` context.
- `apps/mobile/src/services/hero-sync.ts` — API-backed destination/landmark/dish sync with offline `data.js` fallback (`>2s` timeout guard) and `sessionStorage` cache.
- `apps/mobile/scripts/check-images.mjs`, `apps/mobile/public/images/opt/`, `apps/mobile/e2e/hero-sync.spec.ts`, `apps/mobile/tests/hero-journey.test.mjs`.

## 3. Shared Files Touched (Minimal / Styling-Only)

- **Monetization & Membership files** (`subscriptions.tsx`, `sponsored-strip.tsx`, `vip-concierge.tsx`, `monetization-helpers.ts`, `admin/monetization.tsx`): **No business logic, API contracts, quotas, pricing formulas, or endpoints were altered.** Only palette colors/tokens were migrated from hard-coded blues to mode-aware warm Hội An tokens (`getTierPalette(tier, mode)`, `getMonetizationAccents(mode)`) so Free / Plus / Explorer VIP cards match light & dark mode with contrast `>= 4.5:1`.
- **Root Layout & Navigation** (`apps/mobile/src/app/_layout.tsx`): Imports `@/styles/travelai-tokens.css`, renders transparent/light navbar over hero transitioning to themed surface after pin release, retains Plus/VIP membership badge in both states, and hosts the light/dark toggle button.
- **Shared UI & Routes** (`apps/mobile/src/components/ui.tsx`, `catalog.tsx`, `ad-banner.tsx`, `explore.tsx`, `destination/[id].tsx`, `detection`, `feed`, `profile`, `login`, `admin/*`): Replaced hard-coded colors with `useTheme()` tokens; fixed web SearchBar focus outline and 390px wrapping on `/subscriptions`.
- **Destination Images** (`backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java`, `backend/src/main/resources/data.sql`, `backend/src/main/resources/db/015_marketplace_poc_seed.sql`, `apps/mobile/src/services/landmark-media.ts`, `apps/mobile/src/services/banner-3d.ts`): Replaced Yosemite/duplicate Unsplash URLs (e.g., Bà Nà Hills, Hội An, Đỉnh Fansipan, Kinh Thành Huế) with verified local assets under `/images/`.

## 4. Additive Database Changes

- `backend/src/main/resources/db/016_hero_places_metadata.sql` (strictly additive `ADD COLUMN IF NOT EXISTS`, zero `ALTER` on existing columns):
  - `places.hero_order integer`
  - `places.hero_tagline varchar(600)`
  - `places.hero_accent varchar(32)`
- Matching nullable fields added in `Place.java` and exposed via `GET /api/places/provinces` (`PlaceController.java`). Existing rows and monetization tables (`014_subscriptions_and_ads.sql`) are untouched.
