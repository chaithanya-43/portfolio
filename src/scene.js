import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';

const PART_INFO = {
  knot: {
    title: 'The Knot',
    text: 'A lime torus knot with a clear-coat finish. It stands for the tangled problems I like to untangle.',
  },
  pearl: {
    title: 'The Pearl',
    text: 'A chrome sphere at the centre. It reflects the studio around it, like clean data should.',
  },
  orbiters: {
    title: 'The Orbiters',
    text: 'Small shapes on two rings. They mark the steps of a build: data, API, interface and checks.',
  },
};

export function createHeroScene(canvas, stage) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearAlpha(0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const BASE_CAMERA_Z = 9.4;
  camera.position.set(0, 0, BASE_CAMERA_Z);
  camera.lookAt(0, 0, 0);

  // Soft studio reflections for the glassy and metallic surfaces.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTarget = pmrem.fromScene(room, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.85;
  room.dispose?.();
  pmrem.dispose();

  const keyLight = new THREE.DirectionalLight(0xfff3dc, 2.4);
  keyLight.position.set(4, 5, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9dff33, 2.1);
  rimLight.position.set(-6, -3, 3);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xa8bbff, 0.65);
  fillLight.position.set(2, -4, 4);
  scene.add(fillLight);

  // A lime point light that follows the pointer and makes nearby surfaces glow.
  const pointerLight = new THREE.PointLight(0xc8ff4d, 0, 9, 2);
  pointerLight.position.set(0, 0, 2.4);
  scene.add(pointerLight);

  const root = new THREE.Group();
  scene.add(root);

  // Main sculptural form: a glossy lime torus knot around a chrome pearl.
  const knotGeometry = new THREE.TorusKnotGeometry(1.38, 0.36, 260, 40, 2, 3);
  const knotMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xb9ff3d,
    metalness: 0.6,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.35,
    emissive: 0x1d2f00,
    emissiveIntensity: 0.3,
  });
  const knot = new THREE.Mesh(knotGeometry, knotMaterial);
  knot.userData.part = 'knot';
  root.add(knot);

  const pearlMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf2f1e8,
    metalness: 1,
    roughness: 0.08,
    envMapIntensity: 1.5,
  });
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.82, 48, 48), pearlMaterial);
  pearl.userData.part = 'pearl';
  root.add(pearl);

  // Delicate geometric shell that frames the sculpture.
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.4, 1),
    new THREE.MeshBasicMaterial({
      color: 0xc8ff4d,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
    }),
  );
  root.add(shell);

  // Orbit rings.
  const orbitA = [1.12, 0.18, 0.25];
  const orbitB = [-1.0, 0.5, -0.35];

  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(2.34, 0.011, 8, 240),
    new THREE.MeshBasicMaterial({
      color: 0xc8ff4d,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  ringA.rotation.set(...orbitA);
  root.add(ringA);

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.62, 0.009, 8, 240),
    new THREE.MeshBasicMaterial({
      color: 0xf2f0e8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  ringB.rotation.set(...orbitB);
  root.add(ringB);

  // Small objects that travel along the rings.
  const orbiters = [];
  const interactive = [knot, pearl];

  function addOrbiter({ radius, tilt, size, color, speed, offset, shape, metalness = 0.7, roughness = 0.16 }) {
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.set(...tilt);
    root.add(tiltGroup);

    const spin = new THREE.Group();
    tiltGroup.add(spin);

    const geometry =
      shape === 'octa' ? new THREE.OctahedronGeometry(size, 0) : new THREE.SphereGeometry(size, 24, 24);
    const material = new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      envMapIntensity: 1.25,
      emissive: color === 0xc8ff4d ? 0x2c4d00 : 0x000000,
      emissiveIntensity: 0.22,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = radius;
    mesh.userData.part = 'orbiters';
    spin.add(mesh);
    interactive.push(mesh);

    orbiters.push({ spin, mesh, material, baseEmissive: material.emissiveIntensity, speed, offset });
  }

  addOrbiter({ radius: 2.34, tilt: orbitA, size: 0.15, color: 0xc8ff4d, speed: 0.42, offset: 0.4, shape: 'sphere', metalness: 0.35 });
  addOrbiter({ radius: 2.34, tilt: orbitA, size: 0.125, color: 0xf4f1e6, speed: 0.42, offset: 3.5, shape: 'octa', metalness: 0.85, roughness: 0.12 });
  addOrbiter({ radius: 2.62, tilt: orbitB, size: 0.11, color: 0xf4f1e6, speed: -0.27, offset: 1.2, shape: 'sphere', metalness: 0.9, roughness: 0.1 });
  addOrbiter({ radius: 2.62, tilt: orbitB, size: 0.095, color: 0xc8ff4d, speed: -0.27, offset: 4.3, shape: 'octa', metalness: 0.4 });

  // Fine dust in the background.
  let seed = 2026;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const dustCount = 420;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    const radius = 2.5 + random() * 3.4;
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    dustPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.82;
    dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
  }

  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: 0xd8ff8a,
    size: 0.034,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  // Interaction state.
  const HOME_ROTATION = { x: -0.18, y: 0.55 };
  const state = {
    rotX: HOME_ROTATION.x,
    rotY: HOME_ROTATION.y,
    velX: 0,
    velY: 0,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastY: 0,
    hovered: null,
  };
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, px: 0.5, py: 0.5 };
  const intro = { p: reduceMotion ? 1 : 0 };
  let scrollProgress = 0;

  function clampRotationX(value) {
    return THREE.MathUtils.clamp(value, -0.95, 0.95);
  }

  /* ---------- Info card (HTML inside the stage) ---------- */
  const infoCard = document.getElementById('stage-info');
  const infoTitle = document.getElementById('stage-info-title');
  const infoText = document.getElementById('stage-info-text');
  const infoClose = document.getElementById('stage-info-close');
  let activePart = null;

  function showPartInfo(part) {
    if (!PART_INFO[part]) return;
    activePart = part;
    if (infoTitle) infoTitle.textContent = PART_INFO[part].title;
    if (infoText) infoText.textContent = PART_INFO[part].text;
    if (infoCard) infoCard.hidden = false;
    stage.classList.add('has-info');
    stage.dispatchEvent(new CustomEvent('stage:part', { detail: { part } }));
  }

  function hidePartInfo() {
    activePart = null;
    if (infoCard) infoCard.hidden = true;
    stage.classList.remove('has-info');
    stage.dispatchEvent(new CustomEvent('stage:part', { detail: { part: null } }));
  }

  function setActivePartButton(part) {
    stage.querySelectorAll('[data-stage-part]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.stagePart === part));
    });
  }

  stage.addEventListener('stage:part', (event) => setActivePartButton(event.detail?.part ?? null));

  infoClose?.addEventListener('click', (event) => {
    event.stopPropagation();
    hidePartInfo();
  });

  stage.querySelectorAll('[data-stage-part]').forEach((button) => {
    button.addEventListener('pointerdown', (event) => event.stopPropagation());
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const part = button.dataset.stagePart;
      if (activePart === part) hidePartInfo();
      else showPartInfo(part);
    });
  });

  /* ---------- Pointer events ---------- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function updatePointerTarget(event) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.targetX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    pointer.targetY = THREE.MathUtils.clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
    pointer.px = (event.clientX - rect.left) / rect.width;
    pointer.py = (event.clientY - rect.top) / rect.height;
  }

  function pickPart() {
    ndc.set(pointer.targetX, pointer.targetY);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactive, false);
    return hits.length ? hits[0].object.userData.part : null;
  }

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    state.dragging = true;
    state.moved = 0;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.velX = 0;
    state.velY = 0;
    stage.classList.add('is-dragging');
    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is optional.
    }
  }

  function onPointerMove(event) {
    updatePointerTarget(event);
    if (!state.dragging) {
      const hovered = event.pointerType === 'mouse' ? pickPart() : null;
      state.hovered = hovered;
      stage.classList.toggle('is-pointing', Boolean(hovered));
      return;
    }

    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.moved += Math.abs(dx) + Math.abs(dy);

    const sensitivity = event.pointerType === 'touch' ? 0.0105 : 0.0075;
    state.rotY += dx * sensitivity;
    state.rotX = clampRotationX(state.rotX + dy * sensitivity);

    if (!reduceMotion && event.pointerType !== 'touch') {
      state.velX = dy * sensitivity * 0.6;
      state.velY = dx * sensitivity * 0.6;
    } else {
      state.velX = 0;
      state.velY = 0;
    }
  }

  function endDrag(event) {
    if (!state.dragging) return;
    state.dragging = false;
    stage.classList.remove('is-dragging');

    if (event.type === 'pointerup' && state.moved < 6) {
      if (!reduceMotion) state.velY += 0.08;
      // A click (not a drag) on a part opens its info card.
      if (event.pointerType !== 'touch' || state.moved < 6) {
        const part = pickPart();
        if (part) {
          if (activePart === part) hidePartInfo();
          else showPartInfo(part);
        } else if (activePart) {
          hidePartInfo();
        }
      }
    }

    try {
      if (stage.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Pointer capture is optional.
    }
  }

  function onPointerLeave() {
    pointer.targetX = 0;
    pointer.targetY = 0;
    pointer.px = 0.5;
    pointer.py = 0.5;
    state.hovered = null;
    stage.classList.remove('is-pointing');
  }

  function onKeyDown(event) {
    const directions = {
      ArrowLeft: ['y', -0.16],
      ArrowRight: ['y', 0.16],
      ArrowUp: ['x', -0.14],
      ArrowDown: ['x', 0.14],
    };

    if (event.key === 'Home') {
      event.preventDefault();
      state.rotX = HOME_ROTATION.x;
      state.rotY = HOME_ROTATION.y;
      state.velX = 0;
      state.velY = 0;
      hidePartInfo();
      return;
    }

    const direction = directions[event.key];
    if (!direction) return;

    event.preventDefault();
    state.velX = 0;
    state.velY = 0;

    if (direction[0] === 'x') {
      state.rotX = clampRotationX(state.rotX + direction[1]);
    } else {
      state.rotY += direction[1];
    }
  }

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', onPointerLeave);
  stage.addEventListener('keydown', onKeyDown);

  // Keep the canvas sharp at any size.
  function resize() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reduceMotion ? 1.25 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  // Entrance: the sculpture scales in and the camera settles.
  if (!reduceMotion) {
    gsap.to(intro, { p: 1, duration: 1.9, ease: 'power3.out', delay: 0.15 });
  }

  // Scroll progress of the hero (0 at the top, 1 when the hero leaves the screen).
  let scrollTicking = false;
  function readScrollProgress() {
    scrollTicking = false;
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    // The stage is tallest at the hero top; as it moves up the screen, progress grows.
    const travelled = Math.min(1, Math.max(0, -rect.top / Math.max(1, vh * 0.85)));
    scrollProgress = travelled;
  }
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(readScrollProgress);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  readScrollProgress();

  // Animation loop. It pauses when the hero is off screen or the tab is hidden.
  const timer = new THREE.Timer();
  timer.connect(document);
  let elapsed = 0;
  let rafId = 0;
  let running = false;
  let inView = true;
  const baseZ = BASE_CAMERA_Z + 3.2;

  function tick(timestamp) {
    rafId = requestAnimationFrame(tick);
    timer.update(timestamp);
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = reduceMotion ? 0 : (elapsed += dt);

    if (!state.dragging) {
      const damping = Math.exp(-dt * 4.2);
      state.rotY += state.velY + (reduceMotion ? 0 : dt * 0.11);
      state.rotX = clampRotationX(state.rotX + state.velX);
      state.velX *= damping;
      state.velY *= damping;
    }

    const pointerEase = 1 - Math.exp(-dt * 4.5);
    pointer.x += (pointer.targetX - pointer.x) * pointerEase;
    pointer.y += (pointer.targetY - pointer.y) * pointerEase;
    const parallax = reduceMotion ? 0 : 1;
    const sp = reduceMotion ? 0 : scrollProgress;

    const introScale = 0.62 + 0.38 * intro.p;
    root.scale.setScalar(introScale * (1 - sp * 0.14));
    root.position.y = sp * 0.55;

    root.rotation.x = state.rotX - pointer.y * 0.1 * parallax + sp * 0.22;
    root.rotation.y = state.rotY + pointer.x * 0.18 * parallax + sp * 1.15 + (1 - intro.p) * -0.9;
    root.rotation.z = pointer.x * -0.035 * parallax;

    knot.rotation.z = t * 0.045;
    knot.scale.setScalar(1 + Math.sin(t * 1.15) * 0.012);
    pearl.rotation.y = t * 0.14;

    shell.rotation.y = -t * 0.03;
    shell.rotation.x = t * 0.018;
    shell.material.opacity = 0.075 + sp * 0.05;

    for (const orbiter of orbiters) {
      orbiter.spin.rotation.z = orbiter.offset + t * orbiter.speed;
      orbiter.mesh.rotation.y = t * 0.75 + orbiter.offset;
      orbiter.mesh.rotation.x = t * 0.35;
      const lit = (state.hovered === 'orbiters' || activePart === 'orbiters') ? 1.6 : 1;
      orbiter.material.emissiveIntensity = orbiter.baseEmissive * lit;
    }

    dust.rotation.y = t * 0.012;
    dustMaterial.opacity = 0.55 + Math.sin(t * 1.3) * 0.12;
    dustMaterial.size = 0.034 + Math.sin(t * 0.9) * 0.006;

    // Pointer light and proximity glow.
    const centreDist = Math.min(1, Math.hypot(pointer.x, pointer.y));
    const proximity = 1 - centreDist;
    const focus = state.hovered === 'knot' || activePart === 'knot' ? 1 : 0;
    pointerLight.position.set(pointer.x * 2.6, pointer.y * 2.1, 2.4);
    pointerLight.intensity = reduceMotion ? 0 : 1.6 + proximity * 5.5 + focus * 2.2;
    const knotGlow = state.hovered === 'knot' || activePart === 'knot' ? 1 : 0;
    knotMaterial.emissiveIntensity = 0.3 + proximity * 0.35 * parallax + knotGlow * 0.35;
    const pearlFocus = state.hovered === 'pearl' || activePart === 'pearl' ? 1 : 0;
    pearlMaterial.envMapIntensity = 1.5 + pearlFocus * 0.9;

    // On scroll, the camera eases back and rises a little.
    camera.position.x = pointer.x * 0.38 * parallax;
    camera.position.y = pointer.y * 0.24 * parallax + sp * 0.35;
    camera.position.z = baseZ + (BASE_CAMERA_Z - baseZ) * intro.p - sp * 1.1;
    camera.lookAt(0, sp * 0.15, 0);

    renderer.render(scene, camera);
  }

  function start() {
    if (running) return;
    running = true;
    timer.reset();
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(rafId);
  }

  function updateActivity() {
    if (inView && !document.hidden) start();
    else stop();
  }

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      updateActivity();
    },
    { threshold: 0.02 },
  );
  visibilityObserver.observe(stage);
  document.addEventListener('visibilitychange', updateActivity);

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    stop();
    stage.classList.add('no-webgl');
  });

  updateActivity();

  return {
    dispose() {
      stop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', updateActivity);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', endDrag);
      stage.removeEventListener('pointercancel', endDrag);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('keydown', onKeyDown);
      renderer.dispose();
    },
  };
}
