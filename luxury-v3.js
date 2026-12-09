/* ==========================================================================
   M.E.C — V3 "Clinical Atelier · Dark 3D Luxury"
   1. Fixed Moving 3D Ambient Background (#bgCanvas) — scroll & pointer reactive
   2. Hero 3D Frosted-Glass / Obsidian-Gold Serum Sculpture (#orbCanvas)
   3. Tactile 3D Perspective Tilt + Specular Glare + Editorial Interactions
   ========================================================================== */

(function () {
  'use strict';
  const THREE = window.THREE;
  if (!THREE) return;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionScale = reduceMotion ? 0.45 : 1;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = window.matchMedia('(max-width: 767px)').matches;
const isCompact = window.matchMedia('(max-width: 900px)').matches;

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

function ready(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

function dotTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.32, 'rgba(255,244,220,0.58)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture(rgbaInner = 'rgba(216,190,142,0.48)', rgbaMid = 'rgba(216,190,142,0.12)') {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, rgbaInner);
  g.addColorStop(0.42, rgbaMid);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Shared pointer & scroll state for 3D choreography */
const env = {
  px: 0,
  py: 0,
  tx: 0,
  ty: 0,
  scroll: window.scrollY || 0,
  scrollNorm: 0,
  heroScroll: 0,
  hasScrollTrigger: false
};

/* Global mouse/pointer parallax on window so foreground text never blocks tracking */
const onMouseMove = (e) => {
  env.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
  env.ty = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
};
window.addEventListener('mousemove', onMouseMove, { passive: true });
window.addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType !== 'touch') onMouseMove(e);
  },
  { passive: true }
);

const updateScroll = () => {
  env.scroll = window.scrollY || 0;
  if (!env.hasScrollTrigger) {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    env.scrollNorm = Math.min(Math.max(env.scroll / maxScroll, 0), 1);
    const heroEl = document.querySelector('.x3-hero');
    const heroH = heroEl ? Math.max(heroEl.offsetHeight, 1) : Math.max(window.innerHeight, 1);
    env.heroScroll = Math.min(Math.max(env.scroll / heroH, 0), 1.2);
  }
};
updateScroll();
window.addEventListener('scroll', updateScroll, { passive: true });

/* Desktop GSAP ScrollTrigger camera flight & scroll choreography (>= 1024px) */
function initScrollChoreography() {
  if (window.innerWidth < 1024) return;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  env.hasScrollTrigger = true;

  ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'max',
    scrub: 0.5,
    onUpdate: (self) => {
      env.scrollNorm = self.progress;
    }
  });

  const heroEl = document.querySelector('.x3-hero');
  if (heroEl) {
    ScrollTrigger.create({
      trigger: heroEl,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
      onUpdate: (self) => {
        env.heroScroll = self.progress;
      }
    });
  }
}

/* Single unified RAF render loop (no duplicate loops) */
const renderTasks = [];
let loopStarted = false;
let unifiedRaf = 0;
let lastFrameMs = 0;
let elapsedSec = 0;

function registerRenderTask(task) {
  renderTasks.push(task);
}

function stepRenderLoop(nowMs) {
  unifiedRaf = requestAnimationFrame(stepRenderLoop);
  if (document.hidden) {
    lastFrameMs = nowMs;
    return;
  }
  const dt = lastFrameMs ? Math.min((nowMs - lastFrameMs) / 1000, 0.05) : 0.016;
  lastFrameMs = nowMs;
  elapsedSec += dt * motionScale;

  env.px += (env.tx - env.px) * Math.min(1, dt * 3.2);
  env.py += (env.ty - env.py) * Math.min(1, dt * 3.2);

  for (let i = 0; i < renderTasks.length; i++) {
    const task = renderTasks[i];
    if (!task.isActive || task.isActive()) {
      task.tick(elapsedSec, dt);
    }
  }
}

function startUnifiedRenderLoop() {
  if (loopStarted) return;
  loopStarted = true;
  lastFrameMs = performance.now();
  unifiedRaf = requestAnimationFrame(stepRenderLoop);
}

window.addEventListener('pagehide', () => {
  if (unifiedRaf) cancelAnimationFrame(unifiedRaf);
});

/* -------------------------------------------------------------------------- */
/*  1. MOVING 3D AMBIENT BACKGROUND (#bgCanvas)                                */
/* -------------------------------------------------------------------------- */

function initAmbient3DBackground() {
  let canvas = document.getElementById('bgCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'bgCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    return;
  }

  const getW = () => Math.max(window.innerWidth, 1);
  const getH = () => Math.max(window.innerHeight, 1);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
  renderer.setSize(getW(), getH(), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, getW() / getH(), 0.1, 80);
  camera.position.set(0, 0, 12);

  /* --- Undulating 3D Cellular Silk Wave (custom GLSL) --- */
  const waveGeo = new THREE.PlaneGeometry(48, 34, isMobile ? 24 : 108, isMobile ? 18 : 76);
  const waveMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uGold: { value: new THREE.Color(0xd8be8e) },
      uEmerald: { value: new THREE.Color(0x1f382c) }
    },
    vertexShader: `
      uniform float uTime;
      uniform float uScroll;
      uniform vec2 uPointer;
      varying float vElev;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float t = uTime * 0.62 + uScroll * 4.5;
        float w1 = sin(pos.x * 0.42 + t) * cos(pos.y * 0.44 - t * 0.85);
        float w2 = sin((pos.x - pos.y) * 0.28 - t * 0.65) * 0.85;
        float pointerDist = length(uv - vec2(0.5 + uPointer.x * 0.25, 0.5 - uPointer.y * 0.25));
        float ripple = exp(-pointerDist * 3.2) * 0.85;
        pos.z += (w1 + w2) * 1.25 + ripple;
        vElev = (w1 + w2) * 0.55 + ripple;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uGold;
      uniform vec3 uEmerald;
      varying float vElev;
      varying vec2 vUv;

      void main() {
        float ridge = smoothstep(-0.35, 0.85, vElev);
        vec3 col = mix(uEmerald * 0.55, uGold * 0.95, pow(ridge, 1.6));
        float edgeFade = smoothstep(0.0, 0.20, vUv.x) * smoothstep(1.0, 0.80, vUv.x)
                       * smoothstep(0.0, 0.20, vUv.y) * smoothstep(1.0, 0.80, vUv.y);
        // Radial vignette removes the hard silhouette of the plane entirely
        float vign = smoothstep(0.62, 0.22, length(vUv - 0.5));
        float alpha = (0.05 + ridge * 0.10) * edgeFade * vign;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    wireframe: true,
    blending: THREE.AdditiveBlending
  });

  const waveMesh = new THREE.Mesh(waveGeo, waveMat);
  waveMesh.rotation.x = -0.58;
  waveMesh.position.set(0, -1.8, -4.5);
  scene.add(waveMesh);

  /* --- Floating Volumetric Bokeh Orbs & 3D Orbital Ring --- */
  const orbGroup = new THREE.Group();
  scene.add(orbGroup);

  const bgRing = new THREE.Mesh(
    new THREE.TorusKnotGeometry(4.2, 0.014, isMobile ? 48 : 130, isMobile ? 6 : 8, 2, 3),
    new THREE.MeshBasicMaterial({
      color: 0xb8956a,
      transparent: true,
      opacity: isMobile ? 0.048 : 0.085,
      wireframe: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  bgRing.position.set(0, 0, -7);
  scene.add(bgRing);

  const goldGlow = glowTexture('rgba(216,190,142,0.22)', 'rgba(216,190,142,0.05)');
  const sageGlow = glowTexture('rgba(46,92,70,0.26)', 'rgba(24,48,37,0.06)');

  const orbSpecs = [
    { x: -5.2, y: 2.6, z: -5, s: 8.5, tex: goldGlow, op: 0.55, sp: 0.24 },
    { x: 5.5, y: -1.8, z: -6.5, s: 10.5, tex: sageGlow, op: 0.72, sp: 0.19 },
    { x: -2.4, y: -3.5, z: -4, s: 7.2, tex: goldGlow, op: 0.42, sp: 0.31 },
    { x: 3.4, y: 3.2, z: -7, s: 9.0, tex: sageGlow, op: 0.6, sp: 0.22 }
  ];

  const orbs = orbSpecs.map((spec, idx) => {
    const mat = new THREE.SpriteMaterial({
      map: spec.tex,
      transparent: true,
      opacity: spec.op,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(spec.s, spec.s, 1);
    sprite.position.set(spec.x, spec.y, spec.z);
    orbGroup.add(sprite);
    return { sprite, spec, phase: idx * 1.7 };
  });

  /* --- Drifting 3D Champagne Micro-Dust Field --- */
  const dustCount = isMobile ? 60 : 320;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 24;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: isMobile ? 0.045 : 0.038,
    map: dotTexture(),
    color: 0xe6cd9c,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  function renderBg(t) {
    waveMat.uniforms.uTime.value = t;
    waveMat.uniforms.uScroll.value = env.scrollNorm;
    waveMat.uniforms.uPointer.value.set(env.px, env.py);

    waveMesh.position.y = -1.6 + Math.sin(t * 0.35 + env.scrollNorm * 4.0) * 0.65;
    waveMesh.rotation.z = env.scrollNorm * 0.32 + env.px * 0.08 + Math.sin(t * 0.15) * 0.08;
    waveMesh.rotation.x = -0.58 + env.scrollNorm * 0.26;

    bgRing.rotation.x = t * 0.12 + env.scrollNorm * 2.2;
    bgRing.rotation.y = t * 0.16 + env.px * 0.35;
    bgRing.rotation.z = env.scrollNorm * 1.35;
    bgRing.position.y = -env.scrollNorm * 2.4 + Math.sin(t * 0.3) * 0.4;
    bgRing.position.z = -7 + env.scrollNorm * 2.2;
    bgRing.scale.setScalar(1 + env.scrollNorm * 0.18);

    camera.position.x = env.px * 0.48;
    camera.position.y = -env.py * 0.32 - env.scrollNorm * 1.6;
    camera.position.z = 12 - env.scrollNorm * 2.6;
    camera.lookAt(0, -env.scrollNorm * 1.6, -3);

    orbs.forEach(({ sprite, spec, phase }) => {
      sprite.position.x = spec.x + Math.sin(t * spec.sp * 1.4 + phase) * 1.2 + env.px * 0.55;
      sprite.position.y = spec.y + Math.cos(t * spec.sp * 1.1 + phase) * 0.9 - env.scrollNorm * 2.6;
    });

    dust.rotation.y = t * 0.045 + env.px * 0.1;
    dust.rotation.z = t * 0.018;
    dust.rotation.x = env.scrollNorm * 0.48 + env.py * 0.06;
    dust.position.y = ((t * 0.18) % 4) - 2 - env.scrollNorm * 2.2;
  }

  renderBg(0);
  renderer.render(scene, camera);

  registerRenderTask({
    tick: (t) => {
      renderBg(t);
      renderer.render(scene, camera);
    }
  });

  const onResize = () => {
    const w = getW();
    const h = getH();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderer.render(scene, camera);
  };
  window.addEventListener('resize', onResize);

  window.addEventListener('pagehide', () => {
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    renderer.dispose();
  });
}

/* -------------------------------------------------------------------------- */
/*  2. HERO 3D SCULPTURE (#orbCanvas)                                         */
/* -------------------------------------------------------------------------- */

function initHeroScene() {
  const hero = document.querySelector('.x3-hero');
  const canvas = document.getElementById('orbCanvas');
  if (!hero || !canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    hero.classList.add('no-webgl');
    return;
  }

  const width = () => Math.max(canvas.clientWidth || hero.clientWidth, 1);
  const height = () => Math.max(canvas.clientHeight || hero.clientHeight, 1);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.85));
  renderer.setSize(width(), height(), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, width() / height(), 0.1, 100);
  camera.position.set(0, 0, 6);

  /* --- Frosted-Glass / Obsidian Cellular Serum Droplet Shader --- */
  const pearlVert = `
    uniform float uTime;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vObj;
    void main() {
      // Subtle organic liquid-serum breathing micro-displacement
      vec3 p = position;
      float pulse = sin(p.x * 3.1 + uTime * 0.9) * cos(p.y * 2.7 - uTime * 0.7) * 0.018;
      p += normal * pulse;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vObj = p;
      vN = normalize(normalMatrix * normal);
      vV = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `;

  const pearlFrag = `
    uniform vec3 uRim;
    uniform float uIrid;
    uniform float uTime;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vObj;

    void main() {
      vec3 n = normalize(vN);
      vec3 v = normalize(vV);

      vec3 keyL = normalize(vec3(-0.46, 0.66, 0.60));
      vec3 fillL = normalize(vec3(0.72, -0.34, 0.48));

      // Deep obsidian-emerald glass body
      float up = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 col = mix(vec3(0.016, 0.022, 0.019), vec3(0.11, 0.105, 0.088), smoothstep(0.08, 0.98, up));

      // Subsurface champagne-gold cellular scattering rising from core
      float sheen = smoothstep(0.45, -0.85, n.y);
      float caustic = 0.5 + 0.5 * sin(vObj.x * 5.0 + vObj.y * 4.0 + uTime * 0.8);
      col += vec3(0.48, 0.34, 0.16) * sheen * (0.36 + caustic * 0.16);

      // Gold fresnel rim — signature luxury edge light
      float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.35);
      col += uRim * fres * 1.38;

      // Crisp key highlight + soft specular spill
      float rk = clamp(dot(reflect(-keyL, n), v), 0.0, 1.0);
      col += vec3(1.0, 0.98, 0.92) * pow(rk, 180.0) * 3.2;
      col += vec3(1.0, 0.95, 0.85) * pow(rk, 22.0) * 0.14;

      // Warm secondary fill reflection
      float rf = clamp(dot(reflect(-fillL, n), v), 0.0, 1.0);
      col += vec3(0.95, 0.82, 0.58) * pow(rf, 72.0) * 0.62;

      // Subtle iridescent pearl shimmer on grazing angles
      vec3 irid = 0.5 + 0.5 * cos(6.28318 * (fres * 2.5 + uTime * 0.05 + vec3(0.0, 0.34, 0.68)));
      col = mix(col, col * 0.88 + irid * 0.14, fres * uIrid);

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;

  const pearlMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uRim: { value: new THREE.Color(0xe6cd9c) },
      uIrid: { value: 0.24 }
    },
    vertexShader: pearlVert,
    fragmentShader: pearlFrag
  });

  const group = new THREE.Group();
  scene.add(group);

  /* Main cellular droplet / pearl (max 32x32 on mobile for 60fps) */
  const sphereSegs = isMobile ? 32 : 112;
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(0.84, sphereSegs, sphereSegs),
    pearlMat
  );
  group.add(glass);

  /* Translucent outer glass aura shell (desktop only to keep mobile crisp & 60fps) */
  let auraShell = null;
  if (!isMobile) {
    auraShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 64, 64),
      new THREE.MeshBasicMaterial({
        color: 0xb8956a,
        transparent: true,
        opacity: 0.032,
        wireframe: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    group.add(auraShell);
  }

  /* Delicate orbital rings (<= 0.18 opacity on mobile for text legibility) */
  const ringSegs = isMobile ? 64 : 220;
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.0032, 6, ringSegs),
    new THREE.MeshBasicMaterial({
      color: 0xd8be94,
      transparent: true,
      opacity: isMobile ? 0.16 : 0.5,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring1.rotation.set(1.16, -0.32, 0.18);
  group.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.0024, 6, ringSegs),
    new THREE.MeshBasicMaterial({
      color: 0xfdfbf5,
      transparent: true,
      opacity: isMobile ? 0.1 : 0.18,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring2.rotation.set(0.58, 0.86, -0.38);
  group.add(ring2);

  let ring3 = null;
  if (!isMobile) {
    ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(1.66, 0.0018, 6, 180),
      new THREE.MeshBasicMaterial({
        color: 0xb8956a,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    ring3.rotation.set(-0.74, 0.42, 0.62);
    group.add(ring3);
  }

  /* Satellites riding the orbital rings */
  const sats = [];
  const satMat = new THREE.MeshBasicMaterial({ color: 0xf7e7c6, transparent: true, opacity: isMobile ? 0.55 : 0.95, depthWrite: false });
  const sat1 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), satMat);
  ring1.add(sat1);
  sats.push({ mesh: sat1, radius: 1.18, speed: 0.36, phase: 0.6 });

  const sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), satMat);
  ring2.add(sat2);
  sats.push({ mesh: sat2, radius: 1.42, speed: -0.24, phase: 2.8 });

  /* Particles halo */
  const count = isMobile ? 80 : 420;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 2.0 + Math.random() * 3.1;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = radius * Math.cos(phi) * 0.6;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const pMat = new THREE.PointsMaterial({
    size: isMobile ? 0.028 : 0.023,
    map: dotTexture(),
    color: 0xd8be8e,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(pGeo, pMat);
  group.add(particles);

  /* Soft volumetric glow behind the droplet */
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture('rgba(216,190,142,0.58)', 'rgba(216,190,142,0.16)'),
      color: 0xd8be8e,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  glow.scale.set(3.8, 3.8, 1);
  glow.position.z = -1.9;
  group.add(glow);

  /* --- layout --- */
  const base = { x: 0, y: 0, scale: 1 };

  function layout() {
    const w = width();
    const h = height();
    const aspect = w / h;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.85));
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    if (aspect > 1.45) {
      base.x = -1.32;
      base.y = 0.04;
      base.scale = 1.12;
    } else if (aspect > 1.15) {
      base.x = -1.12;
      base.y = 0.06;
      base.scale = 0.96;
    } else if (aspect > 0.85) {
      base.x = -0.92;
      base.y = 0.1;
      base.scale = 0.86;
    } else {
      base.x = 0;
      base.y = 1.72;
      base.scale = isMobile ? 0.36 : 0.42;
    }

    group.position.x += (base.x - group.position.x) * 0.25;
    group.position.y += (base.y - group.position.y) * 0.25;
  }

  layout();

  let inView = true;

  function renderFrame(t) {
    pearlMat.uniforms.uTime.value = t;
    const scrollLift = isMobile ? Math.min(env.heroScroll, 0.5) * 0.28 : env.heroScroll * 0.92;

    group.rotation.y = t * 0.09 + env.px * 0.48 + env.heroScroll * 0.55;
    group.rotation.x = Math.sin(t * 0.24) * 0.05 + env.py * 0.28 - 0.02 + env.heroScroll * 0.22;

    const s = base.scale * (1 + Math.sin(t * 0.55) * 0.012);
    group.scale.setScalar(s);
    group.position.y = base.y - scrollLift + Math.sin(t * 0.55) * 0.05;
    group.position.x = base.x + env.px * 0.09;

    camera.position.z = 6 - (isMobile ? 0 : env.heroScroll * 0.65);

    if (auraShell) {
      auraShell.rotation.y = -t * 0.04;
      auraShell.rotation.z = t * 0.03;
    }

    ring1.rotation.z = t * 0.16;
    ring2.rotation.z = -t * 0.11;
    if (ring3) ring3.rotation.z = t * 0.08;

    particles.rotation.y = t * 0.022;
    particles.rotation.x = Math.sin(t * 0.12) * 0.08;

    sats.forEach(({ mesh, radius, speed, phase }) => {
      const a = t * speed + phase;
      mesh.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
  }

  renderFrame(0);
  renderer.render(scene, camera);
  hero.classList.add('is-live');

  registerRenderTask({
    isActive: () => inView,
    tick: (t) => {
      renderFrame(t);
      renderer.render(scene, camera);
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => { inView = entries[0].isIntersecting; },
      { threshold: 0.02 }
    );
    io.observe(hero);
  }

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => layout());
    ro.observe(hero);
  } else {
    window.addEventListener('resize', layout);
  }

  window.addEventListener('pagehide', () => {
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    renderer.dispose();
  });
}

/* -------------------------------------------------------------------------- */
/*  2B. MANIFESTO 3D CELLULAR MATRIX SCULPTURE (#manifestoCanvas)             */
/* -------------------------------------------------------------------------- */

function initManifestoScene() {
  const canvas = document.getElementById('manifestoCanvas');
  if (!canvas) return;
  const host = canvas.parentElement;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    return;
  }

  const w = () => Math.max(host.clientWidth, 1);
  const h = () => Math.max(host.clientHeight, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
  renderer.setSize(w(), h(), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, w() / h(), 0.1, 40);
  camera.position.set(0, 0, 5.2);

  const root = new THREE.Group();
  scene.add(root);

  /* Faceted obsidian-gold cellular crystal */
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.95, 1),
    new THREE.MeshBasicMaterial({
      color: 0xe6cd9c,
      wireframe: true,
      transparent: true,
      opacity: 0.48
    })
  );
  root.add(core);

  const innerCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.58, 2),
    new THREE.MeshBasicMaterial({
      color: 0xc8a464,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending
    })
  );
  root.add(innerCore);

  /* Double-helix / orbital ribbons */
  const ribbonSegs = isMobile ? 64 : 120;
  const ribbon1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.012, 8, ribbonSegs),
    new THREE.MeshBasicMaterial({ color: 0xd8be94, transparent: true, opacity: isMobile ? 0.36 : 0.55 })
  );
  ribbon1.rotation.set(1.1, 0.4, 0);
  root.add(ribbon1);

  const ribbon2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.008, 8, ribbonSegs),
    new THREE.MeshBasicMaterial({ color: 0xfdfbf5, transparent: true, opacity: isMobile ? 0.16 : 0.26 })
  );
  ribbon2.rotation.set(-0.85, 0.7, 0.3);
  root.add(ribbon2);

  /* Rising serum micro-bubbles */
  const pCount = isMobile ? 45 : 140;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 3.0;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.0;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const bubbles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.05,
      map: dotTexture(),
      color: 0xf0dcb4,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  root.add(bubbles);

  let inView = false;

  const renderM = (t) => {
    core.rotation.y = t * 0.42 + env.px * 0.45;
    core.rotation.x = t * 0.28 + env.py * 0.3;
    const pulse = 1 + Math.sin(t * 1.4) * 0.05;
    core.scale.setScalar(pulse);
    innerCore.rotation.y = -t * 0.55;
    innerCore.scale.setScalar(1 + Math.cos(t * 1.4) * 0.08);
    ribbon1.rotation.z = t * 0.5;
    ribbon2.rotation.z = -t * 0.36;
    bubbles.rotation.y = t * 0.22;
    bubbles.position.y = Math.sin(t * 0.7) * 0.16;
  };

  renderM(0);
  renderer.render(scene, camera);

  registerRenderTask({
    isActive: () => inView,
    tick: (t) => {
      renderM(t);
      renderer.render(scene, camera);
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => { inView = entries[0].isIntersecting; },
      { threshold: 0.02 }
    );
    io.observe(host);
  } else {
    inView = true;
  }

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => {
      renderer.setSize(w(), h(), false);
      camera.aspect = w() / h();
      camera.updateProjectionMatrix();
    });
    ro.observe(host);
  }
}

/* -------------------------------------------------------------------------- */
/*  2C. INNER-PAGE 3D SCULPTURE — scroll-driven champagne crystal              */
/* -------------------------------------------------------------------------- */

function initPageSculpt() {
  if (isMobile) return;
  if (document.querySelector('.x3-hero')) return; /* homepage has its own pearl */

  const hero = document.querySelector('.page-hero, .shop-hero, .booking-hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'v3-sculpt';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    canvas.remove();
    return;
  }

  const getW = () => Math.max(canvas.clientWidth, 1);
  const getH = () => Math.max(canvas.clientHeight, 1);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.setSize(getW(), getH(), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, getW() / getH(), 0.1, 40);
  camera.position.set(0, 0, 5.6);

  const root = new THREE.Group();
  scene.add(root);

  /* Faceted champagne crystal shell */
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.12, 1),
    new THREE.MeshBasicMaterial({
      color: 0xe6cd9c,
      wireframe: true,
      transparent: true,
      opacity: 0.5
    })
  );
  root.add(core);

  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.68, 2),
    new THREE.MeshBasicMaterial({
      color: 0xc8a464,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  root.add(inner);

  /* Orbital ribbons */
  const ribbon1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.012, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xe6cd9c, transparent: true, opacity: 0.55, depthWrite: false })
  );
  ribbon1.rotation.set(1.05, 0.42, 0);
  root.add(ribbon1);

  const ribbon2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.86, 0.007, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xf6f1e7, transparent: true, opacity: 0.26, depthWrite: false })
  );
  ribbon2.rotation.set(-0.82, 0.68, 0.32);
  root.add(ribbon2);

  /* Serum microbubbles */
  const pCount = 130;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 3.4;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const bubbles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.05,
      map: dotTexture(),
      color: 0xf0dcb4,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  root.add(bubbles);

  /* Volumetric halo */
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture('rgba(216,190,142,0.42)', 'rgba(216,190,142,0.1)'),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  glow.scale.set(5.2, 5.2, 1);
  glow.position.z = -1.4;
  root.add(glow);

  let inView = true;

  const progress = () => {
    const h = Math.max(hero.offsetHeight, 1);
    return Math.min(Math.max(window.scrollY / h, 0), 1);
  };

  function renderFrame(t) {
    const p = progress();

    root.rotation.y = p * 2.1 + env.px * 0.4 + t * 0.05;
    root.rotation.x = -0.14 + p * 0.62 + env.py * 0.22;
    root.position.y = -p * 0.95 + Math.sin(t * 0.4) * 0.06;
    root.scale.setScalar(1 + p * 0.2);

    core.rotation.y = t * 0.34;
    core.rotation.z = t * 0.16;
    inner.rotation.y = -t * 0.5;
    inner.rotation.x = t * 0.3;

    ribbon1.rotation.z = t * 0.4 + p * 1.6;
    ribbon2.rotation.z = -t * 0.3 - p * 1.2;
    bubbles.rotation.y = t * 0.16;
    bubbles.position.y = p * 0.6 + Math.sin(t * 0.6) * 0.1;

    camera.position.z = 5.6 - p * 1.15;
    camera.lookAt(0, -p * 0.35, 0);
  }

  renderFrame(0);
  renderer.render(scene, camera);

  registerRenderTask({
    isActive: () => inView,
    tick: (t) => {
      renderFrame(t);
      renderer.render(scene, camera);
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => { inView = entries[0].isIntersecting; },
      { threshold: 0.01 }
    );
    io.observe(hero);
  }

  const onResize = () => {
    renderer.setSize(getW(), getH(), false);
    camera.aspect = getW() / getH();
    camera.updateProjectionMatrix();
  };
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(canvas);
  else window.addEventListener('resize', onResize);

  window.addEventListener('pagehide', () => {
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    renderer.dispose();
  });
}

/* -------------------------------------------------------------------------- */
/*  3. TACTILE 3D PERSPECTIVE TILT + SPECULAR GLARE                            */
/* -------------------------------------------------------------------------- */

function initTilt3D() {
  if (isCompact) return;

  const selectors = [
    '.x3-row',
    '.x3-step',
    '.x3-prod',
    '.x3-quote',
    '.x3-score',
    '.x3-seal',
    '.x3-fact',
    '.x3-arch',
    '.x3-map',
    '.treat-card',
    '.price-card',
    '.prod-card',
    '.contact-card'
  ];

  const cards = document.querySelectorAll(selectors.join(','));
  cards.forEach((el) => {
    el.classList.add('tilt-3d');
    let raf = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(r.width, 1);
      const ny = (e.clientY - r.top) / Math.max(r.height, 1);
      const maxDeg = el.classList.contains('x3-row') ? 2.4 : 6.0;
      const rx = (0.5 - ny) * maxDeg * 2;
      const ry = (nx - 0.5) * maxDeg * 2;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('blur', onLeave);
  });
}

/* -------------------------------------------------------------------------- */
/*  4. REVEALS                                                                 */
/* -------------------------------------------------------------------------- */

function initReveals() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
  );

  items.forEach((el) => io.observe(el));
}

/* -------------------------------------------------------------------------- */
/*  5. HEADER STATE                                                            */
/* -------------------------------------------------------------------------- */

function initHeader() {
  const header = document.getElementById('siteHeader');
  const hero = document.querySelector('.x3-hero, .page-hero, .shop-hero, .booking-hero');
  if (!header) return;

  const onScroll = () => {
    const limit = hero ? Math.min(hero.offsetHeight - 100, 140) : 60;
    header.classList.toggle('is-solid', window.scrollY > Math.max(limit, 32));
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* -------------------------------------------------------------------------- */
/*  6. MAGNETIC BUTTONS                                                        */
/* -------------------------------------------------------------------------- */

function initMagnetic() {
  if (isCompact) return;

  document.querySelectorAll('.magnetic').forEach((el) => {
    let frame = 0;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x * 0.16}px, ${y * 0.22}px, 0)`;
      });
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };

    el.addEventListener('pointerenter', () => {
      el.style.transition = 'transform 220ms cubic-bezier(.23,1,.32,1)';
    });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('blur', reset);
  });
}

/* -------------------------------------------------------------------------- */
/*  7. TREATMENT ROW PREVIEW                                                   */
/* -------------------------------------------------------------------------- */

function initTreatmentPreview() {
  const index = document.querySelector('.x3-index');
  const preview = document.querySelector('.x3-preview');
  if (!index || !preview || !finePointer || reduceMotion) return;

  const img = preview.querySelector('img');
  let target = { x: 0, y: 0 };
  let current = { x: 0, y: 0 };
  let raf = 0;

  const tick = () => {
    raf = requestAnimationFrame(tick);
    current.x += (target.x - current.x) * 0.14;
    current.y += (target.y - current.y) * 0.14;
    preview.style.left = `${current.x}px`;
    preview.style.top = `${current.y}px`;
  };

  index.querySelectorAll('.x3-row').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      const src = row.getAttribute('data-img');
      if (src) img.src = src;
      preview.classList.add('is-on');
      if (!raf) tick();
    });

    row.addEventListener('pointermove', (e) => {
      target.x = Math.min(Math.max(e.clientX, 130), window.innerWidth - 130);
      target.y = Math.min(Math.max(e.clientY, 155), window.innerHeight - 155);
      if (!current.x && !current.y) current = { ...target };
    });

    row.addEventListener('pointerleave', () => {
      preview.classList.remove('is-on');
      cancelAnimationFrame(raf);
      raf = 0;
    });
  });
}

/* -------------------------------------------------------------------------- */
/*  8. PROTOCOL                                                                */
/* -------------------------------------------------------------------------- */

function initProtocol() {
  const steps = Array.from(document.querySelectorAll('.x3-step'));
  const num = document.getElementById('protoNum');
  const label = document.getElementById('protoLabel');
  const cap = document.getElementById('protoCap');
  if (!steps.length || !num) return;

  let timer = 0;

  const setActive = (step) => {
    if (step.classList.contains('is-active')) return;
    steps.forEach((s) => s.classList.toggle('is-active', s === step));

    const apply = () => {
      num.textContent = step.dataset.num;
      label.textContent = step.dataset.label;
      cap.textContent = step.dataset.cap;
      num.style.opacity = '1';
      label.style.opacity = '1';
    };

    if (reduceMotion) {
      apply();
      return;
    }

    num.style.opacity = '0';
    label.style.opacity = '0';
    clearTimeout(timer);
    timer = setTimeout(apply, 170);
  };

  steps.forEach((step) => {
    step.addEventListener('click', () => setActive(step));
  });

  if (!('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target);
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );

  steps.forEach((s) => io.observe(s));
}

/* -------------------------------------------------------------------------- */
/*  9. PRODUCT RAIL                                                            */
/* -------------------------------------------------------------------------- */

function initRail() {
  const rail = document.getElementById('productRail');
  if (!rail) return;

  const buttons = Array.from(document.querySelectorAll('[data-rail]'));
  const amount = () => Math.max(rail.clientWidth * 0.72, 260);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.rail === 'next' ? -1 : 1;
      rail.scrollBy({ left: dir * amount(), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? -1 : 1;
      rail.scrollBy({ left: dir * amount(), behavior: 'smooth' });
    }
  });
}

/* -------------------------------------------------------------------------- */
/*  10. HERO ENTRY                                                             */
/* -------------------------------------------------------------------------- */

function initHeroEntry() {
  const hero = document.querySelector('.x3-hero');
  if (!hero) return;
  requestAnimationFrame(() => {
    setTimeout(() => hero.classList.add('is-in'), reduceMotion ? 0 : 160);
  });
}

/* -------------------------------------------------------------------------- */
/*  BOOT                                                                       */
/* -------------------------------------------------------------------------- */

ready(() => {
  document.documentElement.classList.add('js-ready');

  initHeroEntry();
  initScrollChoreography();
  initAmbient3DBackground();
  initHeroScene();
  initManifestoScene();
  initPageSculpt();
  startUnifiedRenderLoop();
  initTilt3D();
  initReveals();
  initHeader();
  initMagnetic();
  initProtocol();
  initRail();

  window.setTimeout(() => {
    initHeader();
    initMagnetic();
  }, 80);
});
})();
