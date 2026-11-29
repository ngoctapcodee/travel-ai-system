import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { TRIP } from "../src/hero-journey/data.js";
import {
  registerHomepageScrollHandler,
  scrollToHomepageSection,
  setHeroOverlayActive,
} from "../src/hero-journey/hero-nav-state.ts";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../public");

test("Hero Journey TRIP module defines Hội An first and reuses verified public assets", () => {
  assert.ok(Array.isArray(TRIP.destinations));
  assert.equal(TRIP.destinations.length, 3);
  assert.equal(TRIP.destinations[0].slug, "hoi-an");
  assert.equal(TRIP.destinations[0].key, "Hội An");

  for (const dest of TRIP.destinations) {
    assert.ok(dest.slug && dest.key && dest.line && dest.ink && dest.accent);
    const bgFile = path.join(PUBLIC_DIR, dest.bg.replace(/^\//, ""));
    assert.ok(fs.existsSync(bgFile), `Missing background asset: ${dest.bg}`);

    assert.ok(dest.landmarks.length >= 2 && dest.landmarks.length <= 4);
    for (const lm of dest.landmarks) {
      assert.ok(lm.id && lm.name && lm.short && lm.desc && lm.history && lm.mapUrl);
      const lmFile = path.join(PUBLIC_DIR, lm.img.replace(/^\//, ""));
      assert.ok(fs.existsSync(lmFile), `Missing landmark asset: ${lm.img}`);
    }

    assert.ok(dest.dishes.length >= 2 && dest.dishes.length <= 4);
    for (const ds of dest.dishes) {
      assert.ok(ds.id && ds.name && ds.short && ds.desc && ds.taste && ds.whereToEat && ds.mapUrl);
      const dsFile = path.join(PUBLIC_DIR, ds.img.replace(/^\//, ""));
      assert.ok(fs.existsSync(dsFile), `Missing dish asset: ${ds.img}`);
    }
  }
});

test("hero-nav-state coordinates homepage anchor scrolling and overlay reset", () => {
  let lastTarget = null;
  assert.equal(scrollToHomepageSection("top"), false);

  registerHomepageScrollHandler((id) => {
    lastTarget = id;
  });
  assert.equal(scrollToHomepageSection("hj-main-content"), true);
  assert.equal(lastTarget, "hj-main-content");

  setHeroOverlayActive(true);
  setHeroOverlayActive(false);
  registerHomepageScrollHandler(null);
  assert.equal(scrollToHomepageSection("top"), false);
});
