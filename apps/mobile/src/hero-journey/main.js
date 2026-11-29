/* =====================================================================
   INIT HERO JOURNEY — điểm vào duy nhất cho trang chủ travelai-system

   initHeroJourney({ root, scroller, content, onFinish, onHeroActiveChange, onNavigate })
   Trả về { destroy(), scrollToSection(id) } để useEffect trong React dọn sạch khi unmount.
   ===================================================================== */
import { ensureGsapRegistered } from './gsap-runtime.js';
import { getSiteLenis } from './site-lenis.js';
import { TRIP } from './data.js';
import { $, $$, isReducedMotion } from './utils.js';
import { createPetals } from './petals.js';
import { createThread } from './thread.js';
import { createJourney } from './journey.js';
import { createDetail } from './detail.js';
import { createTour } from './tour.js';

const INTRO_SESSION_KEY = 'travelai_hj_intro_seen_v1';

function markPressed(container, activeIdx) {
  if (!container) return;
  container.querySelectorAll('[data-i]').forEach(el => {
    const on = +el.dataset.i === activeIdx;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-pressed', String(on));
  });
}

function createFlatFrames({ canvas, a11yBox, side = 'left', items: initialItems, onPresent, onHover, onPick, onLand }) {
  const reduceMotion = isReducedMotion();
  const { gsap } = ensureGsapRegistered();
  const isLeft = side === 'left';
  const strip = document.createElement('div');
  strip.className = `hj-rail-flat hj-rail-flat--${side}`;
  canvas.replaceWith(strip);
  if (a11yBox) a11yBox.hidden = true;

  let currentItems = [...initialItems], presented = -1;
  function render(list) {
    currentItems = [...list];
    presented = -1;
    strip.innerHTML = currentItems.map((it, i) => `
      <button type="button" class="hj-pframe" data-i="${i}" aria-pressed="false">
        <span class="hj-pframe__pin" aria-hidden="true"></span>
        <span class="hj-pframe__img"><img src="${it.img}" alt="${it.name}" loading="eager"></span>
        <span class="hj-pframe__cap">${it.name}</span>
      </button>`).join('');
  }
  render(initialItems);

  const onOver = e => { const b = e.target.closest('.hj-pframe'); onHover && onHover(b ? +b.dataset.i : -1); };
  const onLeave = () => onHover && onHover(-1);
  const onClick = e => { const b = e.target.closest('.hj-pframe'); if (b) { e.stopPropagation(); onPick && onPick(+b.dataset.i); } };
  strip.addEventListener('pointerover', onOver);
  strip.addEventListener('pointerleave', onLeave);
  strip.addEventListener('click', onClick);

  function present(i) {
    if (i === presented) return;
    presented = i;
    [...strip.querySelectorAll('.hj-pframe')].forEach((el, k) => {
      const on = k === i, behind = i >= 0 && !on;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-pressed', String(on));
      gsap.to(el, {
        x: on ? (isLeft ? 84 : -84) : 0,
        y: behind ? (k < i ? -14 : 14) : 0,
        scale: on ? 1.15 : (behind ? 0.92 : 1),
        rotation: on ? 0 : (isLeft ? -4 : 4),
        opacity: behind ? 0.65 : 1,
        filter: behind ? 'blur(2px) brightness(0.75)' : 'blur(0px) brightness(1)',
        duration: reduceMotion ? 0.4 : 0.95,
        ease: on ? 'back.out(1.5)' : 'power3.out'
      });
      if (on && onLand) {
        const r = el.getBoundingClientRect();
        setTimeout(() => onLand(r.left + r.width / 2, r.top + r.height / 2, currentItems[k]), 450);
      }
    });
    onPresent && onPresent(i, i >= 0 ? currentItems[i] : null);
  }

  return {
    setFocus() {},
    setScrollPush() {},
    present,
    flyOut() {
      present(-1);
      gsap.to(strip.querySelectorAll('.hj-pframe'), {
        x: isLeft ? -180 : 180, rotation: isLeft ? -20 : 20, opacity: 0,
        duration: 0.45, stagger: 0.04, ease: 'power3.in'
      });
    },
    dropIn(newItems) {
      render(newItems);
      gsap.fromTo(strip.querySelectorAll('.hj-pframe'),
        { y: -220, rotation: isLeft ? -14 : 14, opacity: 0 },
        {
          y: 0, rotation: isLeft ? -4 : 4, opacity: 1,
          duration: reduceMotion ? 0.5 : 1.4, stagger: 0.07,
          ease: reduceMotion ? 'power2.out' : 'elastic.out(1, 0.42)'
        }
      );
    },
    get presented() { return presented; },
    get items() { return currentItems; },
    destroy() {
      gsap.killTweensOf(strip.querySelectorAll('.hj-pframe'));
      strip.removeEventListener('pointerover', onOver);
      strip.removeEventListener('pointerleave', onLeave);
      strip.removeEventListener('click', onClick);
    }
  };
}

function createMobileRow({ box, side = 'left', items: initialItems, onPick }) {
  const { gsap } = ensureGsapRegistered();
  const isLeft = side === 'left';
  function render(list) {
    box.innerHTML = list.map((it, i) => `
      <button type="button" class="hj-mframe" data-i="${i}" aria-pressed="false">
        <span class="hj-mframe__img"><img src="${it.img}" alt="${it.name}" loading="eager"></span>
        <span class="hj-mframe__cap">${it.name}</span>
      </button>`).join('');
  }
  render(initialItems);
  const onClick = e => { const b = e.target.closest('.hj-mframe'); if (b) { e.stopPropagation(); onPick && onPick(+b.dataset.i); } };
  box.addEventListener('click', onClick);
  return {
    mark: activeIdx => markPressed(box, activeIdx),
    flyOut: () => gsap.to(box.querySelectorAll('.hj-mframe'), { x: isLeft ? -60 : 60, opacity: 0, duration: 0.35, stagger: 0.03, ease: 'power2.in' }),
    dropIn: newItems => {
      render(newItems);
      gsap.fromTo(box.querySelectorAll('.hj-mframe'), { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.06, ease: 'back.out(1.4)' });
    },
    destroy() {
      gsap.killTweensOf(box.querySelectorAll('.hj-mframe'));
      box.removeEventListener('click', onClick);
    }
  };
}

function buildHeroMarkup(skipIntro) {
  return `
    ${skipIntro ? '' : `
    <div class="hj-intro" aria-hidden="true">
      <svg class="hj-intro__ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92"/></svg>
      <div class="hj-intro__mono"><span>${TRIP.mono[0]}</span><i>·</i><span>${TRIP.mono[1]}</span></div>
      <p class="hj-intro__line">${TRIP.introLine}</p>
    </div>`}

    <div class="hj-letterbox" aria-hidden="true"><i></i><i></i></div>

    <section class="hj-journey" aria-label="Hành trình khám phá di sản Việt Nam">
      <div class="hj-stage">
        <div class="hj-bgwrap">
          <img class="hj-bg hj-bg-main" alt="">
          <div class="hj-wipe">
            <img class="hj-bg hj-bg-wipe" alt="">
          </div>
        </div>
        <div class="hj-shade" aria-hidden="true"></div>

        <div class="hj-px hj-px--clouds" aria-hidden="true"></div>
        <div class="hj-px hj-px--mist" aria-hidden="true"></div>
        <div class="hj-px hj-px--lanterns" aria-hidden="true">
          <span class="hj-orb hj-orb--1"></span>
          <span class="hj-orb hj-orb--2"></span>
          <span class="hj-orb hj-orb--3"></span>
        </div>

        <svg class="hj-ring" aria-hidden="true">
          <circle class="hj-ring-g" r="0"/>
          <circle class="hj-ring-c" r="0"/>
        </svg>

        <nav class="hj-jrail" aria-label="Các chặng điểm đến">
          <svg class="hj-jrail__svg" preserveAspectRatio="none">
            <path class="hj-thread-glow"/>
            <path class="hj-thread-path"/>
          </svg>
          <div class="hj-jrail__boat" aria-hidden="true">
            <svg viewBox="0 0 24 14" width="18" height="11">
              <path d="M2 8.5 Q12 13.5 22 8.5 L19 5.5 L5 5.5 Z" fill="currentColor"/>
              <circle cx="12" cy="4" r="2.3" fill="#FFF7DE"/>
            </svg>
          </div>
          <ol class="hj-jrail__dots"></ol>
        </nav>

        <div class="hj-rail-col hj-rail-col--left">
          <p class="hj-rail-col__tag"><span>Thắng cảnh</span></p>
          <canvas class="hj-rail-gl hj-left-gl"></canvas>
          <div class="hj-rail-a11y hj-left-a11y"></div>
        </div>

        <div class="hj-rail-col hj-rail-col--right">
          <p class="hj-rail-col__tag"><span>Ẩm thực</span></p>
          <canvas class="hj-rail-gl hj-right-gl"></canvas>
          <div class="hj-rail-a11y hj-right-a11y"></div>
        </div>

        <div class="hj-center">
          <p class="hj-eyebrow hj-region"></p>
          <div class="hj-float">
            <h1 class="hj-title">
              <span class="hj-title-base"></span>
              <span class="hj-title-lit" aria-hidden="true"></span>
            </h1>
          </div>
          <p class="hj-line"></p>
          <p class="hj-hint">Bấm khung ảnh hai bên để xem · Cuộn xuống để đi tiếp</p>
        </div>

        <div class="hj-mrails">
          <div class="hj-mrail-group">
            <p class="hj-mrail-group__lbl">Thắng cảnh tiêu biểu · vuốt ngang</p>
            <div class="hj-mrail hj-left-mobile" role="region" aria-label="Thắng cảnh"></div>
          </div>
          <div class="hj-mrail-group">
            <p class="hj-mrail-group__lbl">Ẩm thực đặc sản · vuốt ngang</p>
            <div class="hj-mrail hj-right-mobile" role="region" aria-label="Ẩm thực"></div>
          </div>
        </div>

        <article class="hj-icard" aria-live="polite" hidden>
          <button class="hj-icard__x" type="button" aria-label="Đóng thẻ mô tả">×</button>
          <p class="hj-icard__kicker"></p>
          <h2 class="hj-icard__name"></h2>
          <p class="hj-icard__short"></p>
          <p class="hj-icard__story"></p>
          <dl class="hj-icard__meta">
            <div class="hj-ic-row-hours"><dt>Giờ mở cửa</dt><dd class="hj-ic-hours"></dd></div>
            <div><dt>Chi phí</dt><dd class="hj-ic-price"></dd></div>
            <div><dt class="hj-ic-where-lbl">Địa chỉ</dt><dd class="hj-ic-where"></dd></div>
          </dl>
          <div class="hj-icard__actions">
            <a class="hj-btn hj-btn--light hj-magnetic hj-ic-map" href="#" target="_blank" rel="noopener noreferrer">Xem trên bản đồ</a>
            <button class="hj-btn hj-btn--line-light hj-magnetic hj-ic-ai" type="button">Lên lịch trình AI</button>
            <button class="hj-btn hj-btn--line-light hj-magnetic hj-ic-tours" type="button">Xem tour</button>
            <button class="hj-btn hj-btn--line-light hj-magnetic hj-ic-more" type="button">Chi tiết</button>
          </div>
        </article>

        <button class="hj-autoplay" type="button"><span class="hj-autoplay__dot"></span>Tự chạy</button>
        <p class="hj-scroll" aria-hidden="true"><span></span>Cuộn du hành</p>
      </div>
    </section>

    <aside class="hj-detail" aria-hidden="true" data-lenis-prevent>
      <div class="hj-detail__scrim" data-hj-close></div>
      <div class="hj-detail__postcard" aria-hidden="true">
        <span class="hj-dt-postcard-mono">Bưu thiếp · Hội An</span>
        <p class="hj-dt-postcard-txt is-empty">Ghi vài dòng cảm nhận tại phố cổ…</p>
        <i class="hj-detail__sign">— kỷ niệm hành trình</i>
      </div>
      <div class="hj-detail__panel" role="dialog" aria-modal="true" aria-labelledby="hjDtName">
        <header class="hj-detail__head">
          <p class="hj-eyebrow hj-dt-eyebrow">Hội An · Thắng cảnh</p>
          <button class="hj-detail__x" type="button" data-hj-close aria-label="Đóng">×</button>
        </header>
        <div class="hj-detail__hero"><img class="hj-dt-img" alt=""></div>
        <div>
          <h3 class="hj-detail__title hj-dt-name" id="hjDtName">—</h3>
          <p class="hj-detail__short hj-dt-short"></p>
          <p class="hj-detail__desc hj-dt-desc"></p>
        </div>
        <div class="hj-detail__box">
          <p class="hj-label hj-dt-story-lbl">Câu chuyện &amp; lịch sử</p>
          <p class="hj-detail__txt hj-dt-story"></p>
        </div>
        <div class="hj-detail__grid">
          <div class="hj-detail__box">
            <p class="hj-label hj-dt-where-lbl">Giờ mở cửa</p>
            <p class="hj-detail__txt hj-dt-where"></p>
          </div>
          <div class="hj-detail__box">
            <p class="hj-label">Chi phí tham khảo</p>
            <p class="hj-detail__txt hj-dt-price"></p>
          </div>
        </div>
        <div class="hj-detail__box hj-dt-addr-grp">
          <p class="hj-label">Địa chỉ</p>
          <p class="hj-detail__txt hj-dt-addr"></p>
        </div>
        <label class="hj-detail__box">
          <span class="hj-label">Viết lên bưu thiếp kỷ niệm</span>
          <textarea class="hj-dt-note" maxlength="140" rows="2" placeholder="Ghi vài dòng cảm nhận tại phố cổ…"></textarea>
        </label>
        <footer class="hj-detail__foot">
          <a class="hj-btn hj-btn--line hj-dt-map" href="#" target="_blank" rel="noopener noreferrer">Xem trên bản đồ</a>
          <button class="hj-btn hj-btn--line hj-dt-tours" type="button">Xem tour</button>
          <button class="hj-btn hj-btn--dark hj-dt-ai" type="button">Lên lịch trình AI</button>
        </footer>
      </div>
    </aside>
  `;
}

export function initHeroJourney({
  root,
  scroller,
  content,
  onFinish = () => {},
  onHeroActiveChange = () => {},
  onNavigate = () => {}
} = {}) {
  if (!root || typeof window === 'undefined') {
    return { destroy() {}, scrollToSection() {} };
  }

  const { gsap, ScrollTrigger } = ensureGsapRegistered();
  const reduceMotion = isReducedMotion();
  const D = TRIP.destinations;
  const params = new URLSearchParams(window.location.search);

  let introSeen = false;
  try { introSeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1'; } catch {}
  const skipIntro = introSeen || params.get('skipIntro') === '1';

  root.classList.add('hj-root');
  if (!skipIntro) root.classList.add('hj-is-loading');
  root.innerHTML = buildHeroMarkup(skipIntro);

  /* ---------- 1. Chia sẻ duy nhất 1 thực thể Lenis cho toàn trang ---------- */
  const lenis = getSiteLenis({
    wrapper: scroller || window,
    content: content || null,
    smoothWheel: !reduceMotion,
    duration: 1.15
  });
  if (!skipIntro) lenis.stop(); else lenis.start();

  /* ---------- 2. Tạo con trỏ tròn & canvas cánh hoa riêng cho trang chủ (tự gỡ khi unmount) ---------- */
  document.querySelectorAll('.hj-cursor, .hj-petals').forEach(el => el.remove());

  const cursor = document.createElement('div');
  cursor.className = 'hj-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span>Xem</span>';
  document.body.appendChild(cursor);

  const petalsCanvas = document.createElement('canvas');
  petalsCanvas.className = 'hj-petals';
  petalsCanvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(petalsCanvas);
  const petals = createPetals(petalsCanvas);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
  const onWindowPointerMove = e => {
    mx = e.clientX; my = e.clientY;
    cursor.classList.add('is-on');
    if (!root.classList.contains('hj-is-auto')) heroGlow.spot(e.clientX, e.clientY);
  };
  window.addEventListener('pointermove', onWindowPointerMove);

  const cursorTick = () => {
    cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px,${cy}px)`;
  };
  gsap.ticker.add(cursorTick);
  const cursorView = on => cursor.classList.toggle('is-view', !!on);

  $$('.hj-magnetic', root).forEach(el => {
    const qx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      qx((e.clientX - r.left - r.width / 2) * 0.26);
      qy((e.clientY - r.top - r.height / 2) * 0.34);
    });
    el.addEventListener('pointerleave', () => { qx(0); qy(0); });
  });

  /* ---------- 3. Ngăn kéo chi tiết & Thẻ mô tả showCard() ---------- */
  const detail = createDetail({
    el: $('.hj-detail', root),
    onOpen: () => lenis.stop(),
    onClose: () => lenis.start(),
    onAction: action => onNavigate(action)
  });

  const infoCard = $('.hj-icard', root);
  let activeSelection = null, cardTl = null, journey = null;

  function showCard(item, kind) {
    if (cardTl) cardTl.kill();
    if (!item) {
      activeSelection = null;
      gsap.to(infoCard, {
        opacity: 0, y: 10, duration: 0.25, ease: 'power2.in',
        onComplete: () => { infoCard.hidden = true; infoCard.style.transform = ''; }
      });
      return;
    }

    const dest = journey ? journey.current : D[0];
    const isDish = kind === 'dish';
    const wasHidden = infoCard.hidden;
    infoCard.hidden = false;
    infoCard.classList.toggle('is-left', !isDish);
    infoCard.classList.toggle('is-right', isDish);

    const fill = () => {
      $('.hj-icard__kicker', infoCard).textContent = `${dest.key} · ${isDish ? 'Ẩm thực đặc sản' : 'Thắng cảnh di sản'}`;
      $('.hj-icard__name', infoCard).textContent = item.name;
      $('.hj-icard__short', infoCard).textContent = item.short;
      $('.hj-icard__story', infoCard).textContent = isDish ? item.taste : item.history;

      $('.hj-ic-row-hours', infoCard).hidden = isDish;
      if (!isDish) $('.hj-ic-hours', infoCard).textContent = item.hours;

      $('.hj-ic-price', infoCard).textContent = item.price;
      $('.hj-ic-where-lbl', infoCard).textContent = isDish ? 'Ăn ở đâu' : 'Địa chỉ';
      $('.hj-ic-where', infoCard).textContent = isDish ? item.whereToEat : item.address;
      $('.hj-ic-map', infoCard).href = item.mapUrl || '#';
    };

    cardTl = gsap.timeline();
    if (!wasHidden) {
      cardTl.to(infoCard.children, { opacity: 0, y: -8, duration: 0.16, stagger: 0.02, ease: 'power2.in' });
    }
    cardTl
      .add(fill)
      .set(infoCard, { opacity: 1, y: 0 })
      .fromTo(infoCard.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.48, stagger: 0.04, ease: 'power3.out' }
      );
  }

  /* ---------- 4. Hai dải khung ảnh 3D (nạp lười dynamic import Three.js + dự phòng phẳng) ---------- */
  let destroyed = false;
  const leftMobile = createMobileRow({
    box: $('.hj-left-mobile', root), side: 'left', items: D[0].landmarks,
    onPick: i => selectLandmark(i)
  });
  const rightMobile = createMobileRow({
    box: $('.hj-right-mobile', root), side: 'right', items: D[0].dishes,
    onPick: i => selectDish(i)
  });

  // tạo controller chuyển tiếp trong lúc dynamic import('frames3d.js') đang tải
  const makeProxyRail = opts => {
    let impl = null;
    return {
      attach(real) { impl = real; },
      setFocus: f => impl?.setFocus(f),
      setScrollPush: a => impl?.setScrollPush(a),
      present: i => impl?.present(i),
      flyOut: () => impl?.flyOut(),
      dropIn: list => impl?.dropIn(list),
      get presented() { return impl ? impl.presented : -1; },
      destroy: () => impl?.destroy()
    };
  };

  const leftOpts = {
    rootEl: root,
    canvas: $('.hj-left-gl', root),
    a11yBox: $('.hj-left-a11y', root),
    side: 'left',
    items: D[0].landmarks,
    onHover: i => cursorView(i >= 0),
    onPick: i => selectLandmark(i),
    onOutside: () => dismissSelection(),
    onLand: (x, y) => petals.burst(x, y, 24, 0.8)
  };
  const rightOpts = {
    rootEl: root,
    canvas: $('.hj-right-gl', root),
    a11yBox: $('.hj-right-a11y', root),
    side: 'right',
    items: D[0].dishes,
    onHover: i => cursorView(i >= 0),
    onPick: i => selectDish(i),
    onOutside: () => dismissSelection(),
    onLand: (x, y) => petals.burst(x, y, 24, 0.8)
  };

  const leftRail = makeProxyRail(leftOpts);
  const rightRail = makeProxyRail(rightOpts);

  if (params.get('flat') === '1' || window.matchMedia('(max-width: 767px)').matches) {
    leftRail.attach(createFlatFrames(leftOpts));
    rightRail.attach(createFlatFrames(rightOpts));
  } else {
    import('./frames3d.js')
      .then(({ createFrames3D }) => {
        if (destroyed) return;
        leftRail.attach(createFrames3D(leftOpts));
        rightRail.attach(createFrames3D(rightOpts));
      })
      .catch(err => {
        if (destroyed) return;
        console.warn('WebGL 3D không khả dụng, chuyển sang khung DOM phẳng:', err);
        leftRail.attach(createFlatFrames(leftOpts));
        rightRail.attach(createFlatFrames(rightOpts));
      });
  }

  function dismissSelection() {
    leftRail.present(-1);
    rightRail.present(-1);
    leftMobile.mark(-1);
    rightMobile.mark(-1);
    showCard(null);
  }

  function selectLandmark(i) {
    const list = (journey ? journey.current : D[0]).landmarks;
    if (i < 0 || !list[i]) { dismissSelection(); return; }
    if (activeSelection?.kind === 'landmark' && activeSelection.index === i) {
      dismissSelection();
      return;
    }
    rightRail.present(-1);
    rightMobile.mark(-1);
    activeSelection = { kind: 'landmark', index: i, item: list[i] };
    leftRail.present(i);
    leftMobile.mark(i);
    showCard(list[i], 'landmark');
  }

  function selectDish(i) {
    const list = (journey ? journey.current : D[0]).dishes;
    if (i < 0 || !list[i]) { dismissSelection(); return; }
    if (activeSelection?.kind === 'dish' && activeSelection.index === i) {
      dismissSelection();
      return;
    }
    leftRail.present(-1);
    leftMobile.mark(-1);
    activeSelection = { kind: 'dish', index: i, item: list[i] };
    rightRail.present(i);
    rightMobile.mark(i);
    showCard(list[i], 'dish');
  }

  $('.hj-icard__x', infoCard).addEventListener('click', e => { e.stopPropagation(); dismissSelection(); });
  $('.hj-ic-more', infoCard).addEventListener('click', e => {
    e.stopPropagation();
    if (activeSelection) detail.open(activeSelection.item, activeSelection.kind, journey.current);
  });
  $('.hj-ic-ai', infoCard).addEventListener('click', e => {
    e.stopPropagation();
    const dest = journey ? journey.current : D[0];
    const itemName = activeSelection?.item?.name || dest.key;
    onNavigate({ type: 'itinerary', dest: dest.slug, destName: dest.key, itemName });
  });
  $('.hj-ic-tours', infoCard).addEventListener('click', e => {
    e.stopPropagation();
    const dest = journey ? journey.current : D[0];
    onNavigate({ type: 'tours', dest: dest.slug, query: dest.tourQuery, province: dest.province });
  });
  infoCard.addEventListener('click', e => e.stopPropagation());
  $('.hj-stage', root).addEventListener('click', () => { if (activeSelection) dismissSelection(); });

  const onEscCard = e => {
    if (e.key === 'Escape' && !detail.isOpen && activeSelection) dismissSelection();
  };
  window.addEventListener('keydown', onEscCard);

  /* ---------- 5. Thanh tiến trình sợi chỉ & Chuyển cảnh cuộn ---------- */
  const thread = createThread({
    root,
    destinations: D,
    onSelect: i => journey && lenis.scrollTo(journey.posOf(i), { duration: 1.2 })
  });

  const handleHeroActive = active => {
    cursor.classList.toggle('is-hidden', !active);
    onHeroActiveChange(active);
  };

  journey = createJourney({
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
    onHeroActiveChange: handleHeroActive,
    onFinish,
    onDismissCard: () => dismissSelection()
  });

  /* ---------- 6. Chữ sáng đèn lồng theo chuột ---------- */
  const titleEl = $('.hj-title', root), litEl = $('.hj-title-lit', root);
  const heroGlow = {
    spot(x, y) {
      if (!titleEl || !litEl) return;
      const r = titleEl.getBoundingClientRect();
      litEl.style.setProperty('--mx', (x - r.left) + 'px');
      litEl.style.setProperty('--my', (y - r.top) + 'px');
    },
    sweep(d) {
      return new Promise(res => {
        const r = titleEl.getBoundingClientRect(), o = { x: r.left };
        gsap.to(o, {
          x: r.right, duration: d, ease: 'sine.inOut',
          onUpdate: () => heroGlow.spot(o.x, r.top + r.height / 2),
          onComplete: res
        });
      });
    }
  };

  /* ---------- 7. Chế độ Tự chạy & Màn mở đầu lỗ tròn (chỉ phát lần đầu trong phiên) ---------- */
  const tour = createTour({
    root,
    lenis,
    journey,
    destinations: D,
    selectLandmark,
    selectDish,
    dismissSelection,
    detail,
    heroGlow,
    onFinish
  });

  let introTl = null, rainTimer = 0;

  function playIntro() {
    const intro = $('.hj-intro', root);
    if (!intro) {
      root.classList.remove('hj-is-loading');
      lenis.start();
      ScrollTrigger.refresh();
      thread.build();
      return;
    }

    const hole = { r: 0 };
    const baseChars = $$('.hj-title-base .hj-ch', root);
    const litChars = $$('.hj-title-lit .hj-ch', root);

    introTl = gsap.timeline();
    introTl
      .to($('.hj-intro__ring circle', intro), { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
      .to($$('.hj-intro__mono > *', intro), { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.12, ease: 'power3.out' }, '-=.55')
      .to($('.hj-intro__line', intro), { opacity: 1, duration: 0.5 }, '-=.35')
      .to([$('.hj-intro__mono', intro), $('.hj-intro__line', intro)], { opacity: 0, scale: 0.9, duration: 0.45, ease: 'power2.in' }, '+=.25')
      .add(() => petals.burst(window.innerWidth / 2, window.innerHeight / 2, 42, 1.05))
      .to(hole, {
        r: Math.hypot(window.innerWidth, window.innerHeight) * 0.62,
        duration: 1.32,
        ease: 'expo.inOut',
        onUpdate: () => {
          const m = `radial-gradient(circle at 50% 50%, transparent ${hole.r}px, #000 ${hole.r + 1.5}px)`;
          intro.style.webkitMaskImage = m;
          intro.style.maskImage = m;
        }
      }, '-=.15')
      .to($('.hj-intro__ring', intro), { scale: 7, opacity: 0, duration: 1.32, ease: 'expo.inOut' }, '<')
      .from(baseChars, { yPercent: 110, opacity: 0, rotate: 6, duration: 1.15, stagger: 0.05, ease: 'expo.out' }, '<0.22')
      .from(litChars, { yPercent: 110, opacity: 0, rotate: 6, duration: 1.15, stagger: 0.05, ease: 'expo.out' }, '<')
      .from($$('.hj-region, .hj-line, .hj-hint, .hj-scroll, .hj-jrail', root), {
        opacity: 0, y: 18, duration: 0.8, stagger: 0.05, ease: 'power3.out'
      }, '-=0.7')
      .add(() => {
        if (destroyed) return;
        try { window.sessionStorage.setItem(INTRO_SESSION_KEY, '1'); } catch {}
        intro.remove();
        root.classList.remove('hj-is-loading');
        lenis.start();
        ScrollTrigger.refresh();
        thread.build();
        let k = 0;
        rainTimer = setInterval(() => { petals.rain(2); if (++k > 9) clearInterval(rainTimer); }, 190);
        if (params.get('auto') === '1') setTimeout(tour.start, 700);
      }, '>');

    if (reduceMotion) introTl.timeScale(3);
  }

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (destroyed) return;
      ScrollTrigger.refresh();
      if (skipIntro) {
        thread.build();
        if (params.get('auto') === '1') setTimeout(tour.start, 500);
      } else {
        playIntro();
      }
    });
  } else if (!skipIntro) {
    playIntro();
  }

  function scrollToSection(targetId) {
    if (!targetId || targetId === 'top') {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
    const targetEl = document.getElementById(targetId) || $(targetId);
    if (targetEl) lenis.scrollTo(targetEl, { duration: 1.25, offset: -84 });
  }

  return {
    scrollToSection,
    selectLandmark,
    selectDish,
    dismissSelection,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      clearInterval(rainTimer);
      if (introTl) introTl.kill();
      if (cardTl) cardTl.kill();
      tour.destroy();
      detail.destroy();
      journey.destroy();
      thread.destroy();
      leftRail.destroy();
      rightRail.destroy();
      leftMobile.destroy();
      rightMobile.destroy();
      petals.destroy();
      gsap.ticker.remove(cursorTick);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('keydown', onEscCard);
      cursor.remove();
      lenis.start();
      lenis.unbind(scroller || window);
      onHeroActiveChange(false);
      root.innerHTML = '';
      root.classList.remove('hj-root', 'hj-is-loading', 'hj-is-auto');
    }
  };
}
