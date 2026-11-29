/* =====================================================================
   HÀNH TRÌNH QUA CÁC ĐIỂM ĐẾN  (ghim trên container scroller + hàm destroy)
   ===================================================================== */
import { gsap, ScrollTrigger } from './gsap-runtime.js';
import { $, $$, splitChars, isReducedMotion } from './utils.js';

export const plateau = f => {
  const i = Math.floor(f), x = Math.min(1, Math.max(0, (f - i - 0.22) / 0.56));
  return i + x * x * (3 - 2 * x);
};

export function createJourney({
  root,
  scroller,
  destinations: D,
  lenis,
  petals,
  leftRail,
  rightRail,
  leftMobile,
  rightMobile,
  thread,
  onHeroActiveChange = () => {},
  onFinish = () => {},
  onDismissCard = () => {}
}) {
  const reduceMotion = isReducedMotion();
  const journeyEl = $('.hj-journey', root);
  const stage = $('.hj-stage', root);
  const bgWrap = $('.hj-bgwrap', root);
  const bgImg = $('.hj-bg-main', root);
  const wipeWrap = $('.hj-wipe', root);
  const wipeImg = $('.hj-bg-wipe', root);
  const ring = $('.hj-ring-c', root), ringGlow = $('.hj-ring-g', root);
  const titleWrap = $('.hj-title', root);
  const titleBase = $('.hj-title-base', root), titleLit = $('.hj-title-lit', root);
  const regionEl = $('.hj-region', root), lineEl = $('.hj-line', root);
  const pxClouds = $('.hj-px--clouds', root), pxMist = $('.hj-px--mist', root), pxLanterns = $('.hj-px--lanterns', root);

  const N = D.length;
  let idx = -1, tl = null, kenBurnsTween = null, lastScroll = 0, finishedOnce = false;

  D.forEach(d => {
    [d.bg, ...d.landmarks.map(x => x.img), ...d.dishes.map(x => x.img)].forEach(src => {
      const im = new Image(); im.decoding = 'async'; im.src = src;
    });
  });

  function startKenBurns() {
    if (kenBurnsTween) kenBurnsTween.kill();
    if (reduceMotion) { gsap.set(bgImg, { scale: 1, filter: 'blur(0px)' }); return; }
    kenBurnsTween = gsap.fromTo(bgImg,
      { scale: 1, filter: 'blur(0px)' },
      { scale: 1.08, duration: 20, ease: 'sine.inOut', repeat: -1, yoyo: true }
    );
  }

  function setTitleText(text) {
    titleBase.textContent = text;
    titleLit.textContent = text;
    const baseChars = splitChars(titleBase);
    const litChars = splitChars(titleLit);
    titleLit.removeAttribute('aria-label');
    titleLit.setAttribute('aria-hidden', 'true');
    return [...baseChars, ...litChars];
  }

  function setDest(i, instant = false) {
    if (i === idx || !D[i]) return;
    const d = D[i], first = idx < 0;
    idx = i;
    onDismissCard();
    thread && thread.setActive(i);

    if (instant || first) {
      bgImg.src = d.bg;
      bgImg.alt = d.key;
      stage.style.setProperty('--hj-ink', d.ink);
      stage.style.setProperty('--hj-accent', d.accent);
      regionEl.textContent = d.region;
      lineEl.textContent = d.line;
      setTitleText(d.key.toUpperCase());
      startKenBurns();
      return;
    }

    const tr = titleWrap.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const ox = tr.left + tr.width / 2 - sr.left;
    const oy = tr.top + tr.height / 2 - sr.top;
    const at = `${(ox / sr.width * 100).toFixed(1)}% ${(oy / sr.height * 100).toFixed(1)}%`;

    if (tl) tl.progress(1).kill();
    if (kenBurnsTween) kenBurnsTween.kill();
    gsap.killTweensOf([wipeWrap, wipeImg, bgImg, ring, ringGlow, regionEl, lineEl, pxClouds, pxMist, pxLanterns]);

    wipeImg.src = d.bg;
    wipeImg.alt = d.key;
    [ring, ringGlow].forEach(c => { c.setAttribute('cx', ox); c.setAttribute('cy', oy); });

    leftRail.flyOut();
    rightRail.flyOut();
    leftMobile && leftMobile.flyOut();
    rightMobile && rightMobile.flyOut();

    const oldChars = $$('.hj-ch', titleWrap);

    tl = gsap.timeline()
      .fromTo(bgImg, { scale: 1.1, filter: 'blur(0px)' }, { scale: 1.35, filter: 'blur(7px)', duration: 0.95, ease: 'power2.inOut', immediateRender: false }, 0)
      .fromTo(wipeWrap, { clipPath: `circle(0% at ${at})` }, { clipPath: `circle(150% at ${at})`, duration: 1.08, ease: 'expo.inOut', immediateRender: false }, 0)
      .fromTo(wipeImg, { scale: 1.0 }, { scale: 1.04, duration: 1.15, ease: 'power2.out', immediateRender: false }, 0)
      .fromTo([ring, ringGlow], { attr: { r: 6 }, opacity: 1 }, { attr: { r: Math.hypot(sr.width, sr.height) * 0.95 }, opacity: 0, duration: 1.18, ease: 'expo.inOut', immediateRender: false }, 0)
      .add(() => {
        stage.style.setProperty('--hj-ink', d.ink);
        stage.style.setProperty('--hj-accent', d.accent);
      }, 0.36)
      .to(oldChars, { yPercent: -65, opacity: 0, filter: 'blur(10px)', duration: 0.42, stagger: 0.014, ease: 'power2.in' }, 0)
      .to([regionEl, lineEl], { opacity: 0, y: -12, duration: 0.32, ease: 'power2.in' }, 0)
      .fromTo(pxClouds, { xPercent: -3, opacity: 0.35 }, { xPercent: 4, opacity: 0.7, yoyo: true, repeat: 1, duration: 0.62, ease: 'sine.inOut', immediateRender: false }, 0)
      .fromTo(pxMist, { xPercent: 6, scale: 1 }, { xPercent: -6, scale: 1.08, yoyo: true, repeat: 1, duration: 0.62, ease: 'sine.inOut', immediateRender: false }, 0)
      .fromTo(pxLanterns, { yPercent: 8, xPercent: -8 }, { yPercent: -10, xPercent: 8, yoyo: true, repeat: 1, duration: 0.62, ease: 'sine.inOut', immediateRender: false }, 0)
      .add(() => {
        leftRail.dropIn(d.landmarks);
        rightRail.dropIn(d.dishes);
        leftMobile && leftMobile.dropIn(d.landmarks);
        rightMobile && rightMobile.dropIn(d.dishes);

        setTitleText(d.key.toUpperCase());
        const baseNew = $$('.hj-ch', titleBase);
        const litNew = $$('.hj-ch', titleLit);
        baseNew.forEach((ch, k) => {
          const pair = [ch, litNew[k]].filter(Boolean);
          gsap.fromTo(pair,
            { yPercent: 85, opacity: 0, rotate: 5, filter: 'blur(10px)' },
            { yPercent: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', duration: 0.95, delay: k * 0.04, ease: 'expo.out' }
          );
        });

        regionEl.textContent = d.region;
        lineEl.textContent = d.line;
        gsap.fromTo([regionEl, lineEl], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.72, stagger: 0.08, ease: 'power3.out' });
        petals.burst(sr.left + ox, sr.top + oy, 34, 0.92);
      }, 0.52)
      .add(() => {
        bgImg.src = d.bg;
        bgImg.alt = d.key;
        gsap.set(bgImg, { scale: 1.04, filter: 'blur(0px)' });
        gsap.set(wipeWrap, { clipPath: 'circle(0% at 50% 50%)' });
        startKenBurns();
      });
  }

  setDest(0, true);
  onHeroActiveChange(true);

  const st = ScrollTrigger.create({
    scroller: scroller || window,
    trigger: journeyEl,
    start: 'top top',
    end: () => '+=' + window.innerHeight * Math.max(1, N - 1) * 0.7,
    pin: true,
    onUpdate: s => {
      const vel = s.getVelocity() / 320;
      const acc = vel - lastScroll;
      lastScroll = vel;
      leftRail.setScrollPush(acc);
      rightRail.setScrollPush(acc);

      const held = N > 1 ? plateau(s.progress * (N - 1)) / (N - 1) : 0;
      thread && thread.set(held);

      gsap.set(bgWrap, { yPercent: (s.progress - 0.5) * -5 });
      gsap.set(pxClouds, { yPercent: s.progress * -8 });
      gsap.set(pxMist, { yPercent: s.progress * -14 });
      gsap.set(pxLanterns, { yPercent: s.progress * -22 });

      const nextIdx = Math.min(N - 1, Math.floor(s.progress * N * 0.999));
      setDest(nextIdx);
    },
    onLeave: () => {
      onHeroActiveChange(false);
      if (!finishedOnce) {
        finishedOnce = true;
        onFinish();
      }
    },
    onEnterBack: () => onHeroActiveChange(true),
    onEnter: () => onHeroActiveChange(true),
    onRefresh: () => thread && thread.build()
  });

  // đồng bộ trạng thái navbar khi cuộn vượt qua đáy vùng ghim
  const onScrollerScroll = () => {
    const curY = scroller && scroller !== window ? scroller.scrollTop : window.scrollY;
    const heroVisible = curY < st.end + window.innerHeight * 0.85;
    onHeroActiveChange(heroVisible);
  };
  (scroller || window).addEventListener('scroll', onScrollerScroll, { passive: true });

  const posOf = i => N <= 1 ? st.start : st.start + (i + 0.45) / N * (st.end - st.start);

  const onKeyDown = e => {
    if (!st.isActive || root.classList.contains('hj-is-loading')) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (idx < N - 1) { e.preventDefault(); lenis.scrollTo(posOf(idx + 1), { duration: 1.15 }); }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (idx > 0) { e.preventDefault(); lenis.scrollTo(posOf(idx - 1), { duration: 1.15 }); }
    }
  };
  window.addEventListener('keydown', onKeyDown);

  return {
    st,
    posOf,
    setDest,
    get index() { return idx; },
    get current() { return D[idx] || D[0]; },
    destroy() {
      if (tl) tl.kill();
      if (kenBurnsTween) kenBurnsTween.kill();
      st.kill();
      (scroller || window).removeEventListener('scroll', onScrollerScroll);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
