/* =====================================================================
   KHUNG ẢNH POLAROID 3D DẠNG CON LẮC  (tái sử dụng three@0.187 của travelai-system)
   Tự dừng vòng lặp khi khuất màn hình + giải phóng sạch WebGL khi destroy()
   ===================================================================== */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gsap } from './gsap-runtime.js';
import { isReducedMotion } from './utils.js';

const W = 1.34, H = 1.60;
const RIBBON = 0.20;
const VGAP = 1.90;
const BAR_LEN = 1.78;

const VERT = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = `
  uniform sampler2D map; uniform float blur; uniform float dim; uniform float alpha;
  varying vec2 vUv;
  void main(){
    vec2 o = vec2(blur * 0.0022, blur * 0.0016);
    vec4 c = (texture2D(map, vUv + vec2( o.x,  o.y), blur) + texture2D(map, vUv + vec2(-o.x,  o.y), blur)
            + texture2D(map, vUv + vec2( o.x, -o.y), blur) + texture2D(map, vUv + vec2(-o.x, -o.y), blur)) * 0.25;
    if (c.a < 0.02) discard;
    gl_FragColor = vec4(c.rgb * dim, c.a * alpha);
  }`;
const SHADOW_FRAG = `
  uniform sampler2D map; uniform float blur; uniform float strength;
  varying vec2 vUv;
  void main(){
    float a = texture2D(map, vUv, blur).a;
    vec2 e = smoothstep(vec2(0.0), vec2(0.12), vUv) * smoothstep(vec2(0.0), vec2(0.12), 1.0 - vUv);
    gl_FragColor = vec4(0.05, 0.04, 0.03, a * e.x * e.y * strength);
  }`;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makePolaroidTexture(item) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.NoColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;

  function paint(img) {
    g.clearRect(0, 0, 512, 512);
    const pad = 22, cardW = 512 - pad * 2, cardH = 512 - pad * 2;
    roundRect(g, pad, pad, cardW, cardH, 20);
    g.fillStyle = '#FFFDF8';
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(180, 152, 112, 0.35)';
    g.stroke();

    g.beginPath();
    g.arc(256, pad + 13, 5, 0, Math.PI * 2);
    g.fillStyle = '#C99B53';
    g.fill();

    const ix = pad + 22, iy = pad + 26, iw = cardW - 44, ih = cardH - 108;
    g.save();
    roundRect(g, ix, iy, iw, ih, 10);
    g.clip();
    if (img && img.naturalWidth) {
      const ir = img.naturalWidth / img.naturalHeight, br = iw / ih;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (ir > br) { sw = sh * br; sx = (img.naturalWidth - sw) / 2; }
      else { sh = sw / br; sy = (img.naturalHeight - sh) * 2 / 5; }
      g.drawImage(img, sx, sy, sw, sh, ix, iy, iw, ih);
      const grd = g.createLinearGradient(0, iy + ih * 0.65, 0, iy + ih);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(1, 'rgba(20,12,6,0.22)');
      g.fillStyle = grd;
      g.fillRect(ix, iy, iw, ih);
    } else {
      const ph = g.createLinearGradient(ix, iy, ix + iw, iy + ih);
      ph.addColorStop(0, '#3D2B1F'); ph.addColorStop(1, '#7A5438');
      g.fillStyle = ph;
      g.fillRect(ix, iy, iw, ih);
    }
    g.restore();

    g.fillStyle = '#2B2118';
    g.font = '500 24px Georgia, serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const label = item.name.length > 24 ? item.name.slice(0, 23) + '…' : item.name;
    g.fillText(label, 256, iy + ih + 42);
    tex.needsUpdate = true;
  }

  paint(null);
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => paint(img);
  img.src = item.img;
  return tex;
}

function syncA11yButtons(a11yBox, items, side, onPick) {
  if (!a11yBox) return;
  const kind = side === 'left' ? 'Thắng cảnh' : 'Ẩm thực';
  a11yBox.innerHTML = items.map((it, i) => `
    <button type="button" class="hj-rail-a11y__btn" data-i="${i}" aria-pressed="false"
      aria-label="${kind}: ${it.name} — ${it.short}">
      <span>${it.name}</span>
    </button>`).join('');
  a11yBox.onclick = e => {
    const b = e.target.closest('button');
    if (b) { e.stopPropagation(); onPick(+b.dataset.i); }
  };
}

function markPressed(container, activeIdx) {
  if (!container) return;
  container.querySelectorAll('[data-i]').forEach(el => {
    const on = +el.dataset.i === activeIdx;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-pressed', String(on));
  });
}

export function createFrames3D({
  rootEl,
  canvas,
  a11yBox,
  side = 'left',
  items: initialItems,
  onPresent,
  onHover,
  onPick,
  onOutside,
  onLand
}) {
  const reduceMotion = isReducedMotion();
  const isLeft = side === 'left';
  const baseTilt = (isLeft ? -4 : 4) * Math.PI / 180;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0, 15);

  const root = new THREE.Group();
  scene.add(root);

  const brass = new THREE.MeshPhysicalMaterial({ color: 0xd9b26a, metalness: 1, roughness: 0.24, clearcoat: 0.55 });
  const barGeo = new THREE.CylinderGeometry(0.036, 0.036, BAR_LEN, 24);
  barGeo.rotateZ(Math.PI / 2);
  const ballGeo = new THREE.SphereGeometry(0.082, 24, 14);
  const verticalRodGeo = new THREE.CylinderGeometry(0.022, 0.022, 7.2, 18);

  const spine = new THREE.Mesh(verticalRodGeo, brass);
  spine.position.set(isLeft ? -1.68 : 1.68, 0.0, -0.08);
  root.add(spine);

  const planeGeo = new THREE.PlaneGeometry(W, H);
  const ribbonGeo = new THREE.PlaneGeometry(0.045, RIBBON);
  ribbonGeo.translate(0, -RIBBON / 2, 0);
  const ribbonMatBase = new THREE.MeshStandardMaterial({
    color: 0xf4e4c4, roughness: 0.45, side: THREE.DoubleSide, transparent: true
  });

  let currentItems = [...initialItems];
  let B = [];
  let meshes = [];
  let presented = -1;
  let focus = 0, target = 0, scrollAcc = 0;
  let destroyed = false;

  function clearSlots() {
    B.forEach(b => {
      gsap.killTweensOf(b);
      root.remove(b.barGroup, b.pivot, b.shadowPivot);
      b.mat.uniforms.map.value?.dispose();
      b.mat.dispose();
      b.sMat.dispose();
      b.ribbon.material.dispose();
    });
    B = [];
    meshes = [];
  }

  function buildSlots(list) {
    clearSlots();
    currentItems = [...list];
    presented = -1;
    const n = currentItems.length;
    syncA11yButtons(a11yBox, currentItems, side, idx => onPick && onPick(idx));

    B = currentItems.map((it, i) => {
      const tex = makePolaroidTexture(it);
      const hangX = (isLeft ? -0.82 : 0.82) + (i % 2 ? (isLeft ? 0.08 : -0.08) : 0);
      const hangY = ((n - 1) / 2 - i) * VGAP - 0.36 + RIBBON + H / 2;

      const barGroup = new THREE.Group();
      barGroup.position.set(hangX, hangY, 0);
      barGroup.add(new THREE.Mesh(barGeo, brass));
      for (const s of [-1, 1]) {
        const ball = new THREE.Mesh(ballGeo, brass);
        ball.position.x = s * BAR_LEN / 2;
        barGroup.add(ball);
      }
      root.add(barGroup);

      const pivot = new THREE.Group();
      root.add(pivot);

      const mat = new THREE.ShaderMaterial({
        uniforms: { map: { value: tex }, blur: { value: 0 }, dim: { value: 1 }, alpha: { value: 1 } },
        vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false
      });

      const frontMesh = new THREE.Mesh(planeGeo, mat);
      frontMesh.position.set(0, -(RIBBON + H / 2), 0.004);
      frontMesh.userData.index = i;

      const backMesh = new THREE.Mesh(planeGeo, mat);
      backMesh.position.set(0, -(RIBBON + H / 2), -0.004);
      backMesh.rotation.y = Math.PI;
      backMesh.userData.index = i;

      pivot.add(frontMesh, backMesh);
      meshes.push(frontMesh, backMesh);

      const ribbon = new THREE.Mesh(ribbonGeo, ribbonMatBase.clone());
      pivot.add(ribbon);

      const sMat = new THREE.ShaderMaterial({
        uniforms: { map: { value: tex }, blur: { value: 3.2 }, strength: { value: 0.42 } },
        vertexShader: VERT, fragmentShader: SHADOW_FRAG, transparent: true, depthWrite: false
      });
      const shadowPivot = new THREE.Group();
      const shadow = new THREE.Mesh(planeGeo, sMat);
      shadow.position.set(0, -(RIBBON + H / 2), 0);
      shadowPivot.add(shadow);
      root.add(shadowPivot);

      return {
        i, item: it, barGroup, pivot, mat, ribbon, shadowPivot, sMat,
        hangX, hangY,
        a: (Math.random() - 0.5) * 0.06,
        va: (Math.random() - 0.5) * 0.18,
        pres: 0,
        bounce: 0,
        spread: 0,
        flip: isLeft ? 1 : -1,
        flyX: 0, flyY: 0, flyRot: 0,
        alpha: 1, extraBlur: 0
      };
    });
  }

  buildSlots(initialItems);

  function syncA11yPositions() {
    if (!a11yBox || !canvas.clientWidth) return;
    const btns = a11yBox.querySelectorAll('.hj-rail-a11y__btn');
    const v = new THREE.Vector3();
    B.forEach((b, i) => {
      const btn = btns[i];
      if (!btn) return;
      v.set(b.hangX, b.hangY - (RIBBON + H / 2), 0).project(camera);
      btn.style.left = `${(v.x * 0.5 + 0.5) * canvas.clientWidth}px`;
      btn.style.top = `${(-v.y * 0.5 + 0.5) * canvas.clientHeight}px`;
    });
  }

  function resize() {
    if (destroyed) return;
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    syncA11yPositions();
  }
  resize();
  window.addEventListener('resize', resize);

  const mouse = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  let wind = 0, lastX = null, hover = -1, dwell = 0, dwellTriggered = -1;

  const onPointerMove = e => {
    const r = canvas.getBoundingClientRect();
    mouse.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    if (lastX !== null) wind += e.clientX - lastX;
    lastX = e.clientX;
  };
  const onPointerLeave = () => {
    mouse.set(9, 9); lastX = null; dwell = 0; dwellTriggered = -1; setHover(-1);
  };
  const onCanvasClick = e => {
    if (hover >= 0) {
      e.stopPropagation();
      onPick && onPick(hover);
    } else if (presented >= 0 && onOutside) {
      onOutside();
    }
  };
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('click', onCanvasClick);

  function setHover(i) {
    if (i !== hover) {
      hover = i;
      dwell = 0;
      if (i < 0) dwellTriggered = -1;
      canvas.style.cursor = i >= 0 ? 'pointer' : '';
      onHover && onHover(i);
    }
  }

  const PRESENT_X = isLeft ? 0.36 : -0.36;
  const PRESENT_Y = -0.05 + (RIBBON + H / 2);
  const PRESENT_Z = 4.2;

  function present(i) {
    if (destroyed || i === presented) return;
    if (presented >= 0 && B[presented]) {
      gsap.to(B[presented], { pres: 0, bounce: 0, duration: 0.95, ease: 'power3.inOut', overwrite: true });
    }
    presented = i;
    markPressed(a11yBox, i);

    B.forEach((b, k) => {
      gsap.to(b, {
        spread: i < 0 ? 0 : (k === i ? 0 : (k < i ? 1 : -1) * 0.52),
        duration: 1.15,
        ease: 'power3.inOut',
        overwrite: 'auto'
      });
    });

    if (i >= 0 && B[i]) {
      const b = B[i];
      b.flip = b.a >= 0 ? 1 : -1;
      gsap.to(b, {
        pres: 1,
        duration: reduceMotion ? 0.45 : 1.35,
        ease: 'power3.inOut',
        overwrite: 'auto'
      });
      if (!reduceMotion) {
        gsap.fromTo(b, { bounce: 0 }, {
          bounce: 0.085,
          duration: 0.24,
          delay: 0.95,
          ease: 'power2.out',
          onComplete: () => {
            if (destroyed) return;
            gsap.to(b, { bounce: 0, duration: 0.48, ease: 'back.out(3)' });
            if (onLand) {
              const r = canvas.getBoundingClientRect();
              const v = new THREE.Vector3(PRESENT_X, PRESENT_Y - (RIBBON + H / 2), PRESENT_Z).project(camera);
              onLand(r.left + (v.x * 0.5 + 0.5) * r.width, r.top + (-v.y * 0.5 + 0.5) * r.height, b.item);
            }
          }
        });
      }
      [i - 1, i + 1].forEach(k => B[k] && (B[k].va += (k < i ? -1 : 1) * 0.75));
    }
    onPresent && onPresent(i, i >= 0 ? B[i]?.item : null);
  }

  function flyOut() {
    if (destroyed) return;
    present(-1);
    const outX = isLeft ? -3.3 : 3.3;
    const outRot = (isLeft ? -20 : 20) * Math.PI / 180;
    B.forEach((b, k) => {
      gsap.killTweensOf(b);
      gsap.to(b, {
        flyX: outX,
        flyY: 0.35 - k * 0.12,
        flyRot: outRot,
        extraBlur: 2.8,
        alpha: 0,
        duration: 0.48,
        delay: k * 0.04,
        ease: 'power3.in'
      });
    });
  }

  function dropIn(newItems) {
    if (destroyed) return;
    buildSlots(newItems);
    syncA11yPositions();
    B.forEach((b, k) => {
      b.flyX = 0;
      b.flyY = 4.8 + k * 0.55;
      b.flyRot = (isLeft ? -14 : 14) * Math.PI / 180;
      b.alpha = 0;
      b.extraBlur = 0;
      b.va = (isLeft ? 1 : -1) * (0.65 + k * 0.15);
      gsap.to(b, { alpha: 1, duration: 0.35, delay: k * 0.07, ease: 'power2.out' });
      gsap.to(b, {
        flyY: 0,
        flyRot: 0,
        duration: reduceMotion ? 0.55 : 1.65,
        delay: k * 0.07,
        ease: reduceMotion ? 'power2.out' : 'elastic.out(1, 0.42)'
      });
    });
  }

  const timer = new THREE.Timer();
  let running = false, raf = 0;

  function frame(ts) {
    if (!running || destroyed) return;
    raf = requestAnimationFrame(frame);
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 1 / 30), t = timer.getElapsed();

    focus += (target - focus) * (1 - Math.pow(0.004, dt));

    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(meshes, false)[0];
    setHover(hit && B[hit.object.userData.index]?.alpha > 0.4 ? hit.object.userData.index : -1);

    if (
      hover >= 0 &&
      presented !== hover &&
      dwellTriggered !== hover &&
      window.matchMedia('(hover: hover)').matches &&
      !rootEl?.classList.contains('hj-is-auto')
    ) {
      dwell += dt;
      if (dwell > 0.48) {
        dwellTriggered = hover;
        onPick && onPick(hover);
      }
    }
    wind *= 0.86;
    scrollAcc *= 0.88;

    for (const b of B) {
      let push = scrollAcc * (isLeft ? 0.014 : -0.014) + Math.sin(t * 0.75 + b.i * 1.65) * 0.055;
      if (hit && hit.object.userData.index === b.i) push += wind * 0.016;
      if (!reduceMotion) {
        b.va += (-9 * b.a - 1.1 * b.va + push) * dt;
        b.a = Math.max(-0.52, Math.min(0.52, b.a + b.va * dt));
      } else {
        b.a = 0; b.va = 0;
      }

      const p = b.pres;
      const hx = b.hangX + b.flyX;
      const hy = b.hangY + b.spread * 0.7 + b.flyY;
      const hz = -Math.abs(b.spread) * 0.45;

      b.barGroup.position.set(b.hangX + b.flyX * 0.4, b.hangY + b.spread * 0.7, -0.04);
      b.pivot.position.set(
        hx + (PRESENT_X - hx) * p,
        hy + (PRESENT_Y - hy) * p + Math.sin(p * Math.PI) * 0.85 + b.bounce,
        hz + (PRESENT_Z - hz) * p
      );
      b.pivot.scale.setScalar(1 + b.bounce * 0.6);
      b.pivot.rotation.z = (baseTilt + b.a) * (1 - p) + b.flyRot;
      b.pivot.rotation.y = b.flip * Math.PI * p + Math.sin(t * 0.65) * 0.045 * p;
      b.ribbon.material.opacity = (1 - Math.min(1, p * 3)) * b.alpha;

      const behind = presented >= 0 && presented !== b.i;
      const targetDim = behind ? 0.7 : 1;
      const targetBlur = (behind ? 1.6 : 0) + b.extraBlur;
      b.mat.uniforms.dim.value += (targetDim - b.mat.uniforms.dim.value) * 0.1;
      b.mat.uniforms.blur.value += (targetBlur - b.mat.uniforms.blur.value) * 0.1;
      b.mat.uniforms.alpha.value = b.alpha;

      b.shadowPivot.position.set(
        b.pivot.position.x + (isLeft ? 0.22 : -0.22) + p * 0.18,
        b.pivot.position.y - 0.24 - p * 0.18,
        b.pivot.position.z - 0.55 - p * 0.8
      );
      b.shadowPivot.rotation.copy(b.pivot.rotation);
      b.sMat.uniforms.strength.value = (0.42 - p * 0.14) * b.alpha;
    }

    renderer.render(scene, camera);
  }

  const io = new IntersectionObserver(([en]) => {
    if (destroyed) return;
    if (en.isIntersecting && !running) { running = true; resize(); timer.reset(); frame(performance.now()); }
    else if (!en.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  });
  io.observe(canvas);

  return {
    setFocus(f) { target = Math.max(0, Math.min(currentItems.length - 1, f)); },
    setScrollPush(acc) { scrollAcc = Math.max(-18, Math.min(18, acc)); },
    present,
    flyOut,
    dropIn,
    get presented() { return presented; },
    get items() { return currentItems; },
    destroy() {
      destroyed = true;
      running = false;
      cancelAnimationFrame(raf);
      timer.dispose();
      io.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('click', onCanvasClick);
      clearSlots();
      planeGeo.dispose();
      ribbonGeo.dispose();
      barGeo.dispose();
      ballGeo.dispose();
      verticalRodGeo.dispose();
      brass.dispose();
      ribbonMatBase.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    }
  };
}
