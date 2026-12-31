import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const NODE_RADIUS = 3.15;
const CORE_LINKS = 6;

function makeLabelTexture(text, color) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, 64);
  ctx.font = '600 30px "Syne Variable", "Syne", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, size / 2, 34);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  return texture;
}

/**
 * A 3D "skills universe": a lime core, one node per skill group, links and moving pulses.
 * The HTML around it handles the text panel and the keyboard buttons.
 */
export function createSkillsUniverse(stage, categories, { onHover, onSelect, onOpenProject } = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({
    canvas: stage.querySelector('canvas') || undefined,
    antialias: true,
    alpha: true,
  });
  renderer.setClearAlpha(0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 1.2, 9.6);
  camera.lookAt(0, 0, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTarget = pmrem.fromScene(room, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.7;
  room.dispose?.();
  pmrem.dispose();

  const keyLight = new THREE.DirectionalLight(0xfff3dc, 2.0);
  keyLight.position.set(4, 5, 6);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x9dff33, 1.8);
  rimLight.position.set(-6, -3, 3);
  scene.add(rimLight);

  const pointerLight = new THREE.PointLight(0xc8ff4d, 0, 12, 2);
  pointerLight.position.set(0, 0, 2.6);
  scene.add(pointerLight);

  const universe = new THREE.Group();
  scene.add(universe);

  // ---------- Core ----------
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.62, 1),
    new THREE.MeshStandardMaterial({
      color: 0xc8ff4d,
      emissive: 0x4d7a00,
      emissiveIntensity: 0.9,
      metalness: 0.35,
      roughness: 0.25,
    }),
  );
  universe.add(core);

  const coreShell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 1),
    new THREE.MeshBasicMaterial({ color: 0xc8ff4d, wireframe: true, transparent: true, opacity: 0.18, depthWrite: false }),
  );
  universe.add(coreShell);

  // ---------- Nodes ----------
  const nodes = [];
  const ringGeometry = new THREE.TorusGeometry(0.62, 0.018, 8, 64);
  const nodeGeometry = new THREE.IcosahedronGeometry(0.36, 1);

  categories.forEach((category, index) => {
    const angle = (index / categories.length) * Math.PI * 2 - Math.PI / 2;
    const position = new THREE.Vector3(
      Math.cos(angle) * NODE_RADIUS,
      Math.sin(angle * 2) * 0.62,
      Math.sin(angle) * NODE_RADIUS,
    );

    const color = new THREE.Color(category.color || '#c8ff4d');
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive: color.clone().multiplyScalar(0.35),
      emissiveIntensity: 0.6,
      metalness: 0.35,
      roughness: 0.28,
      envMapIntensity: 1.1,
    });
    const mesh = new THREE.Mesh(nodeGeometry, material);
    mesh.position.copy(position);
    mesh.userData.index = index;
    universe.add(mesh);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.copy(position);
    ring.lookAt(0, 4.5, 0);
    universe.add(ring);

    const label = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeLabelTexture(category.name, category.color || '#f2f0e8'),
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    );
    label.position.copy(position).add(new THREE.Vector3(0, 0.92, 0));
    label.scale.set(1.7, 0.42, 1);
    universe.add(label);

    nodes.push({ index, position, mesh, material, ring, ringMaterial, label, baseScale: 1 });
  });

  // ---------- Links and pulses ----------
  const linkMaterial = new THREE.LineBasicMaterial({ color: 0xc8ff4d, transparent: true, opacity: 0.26 });
  const ringLinkMaterial = new THREE.LineBasicMaterial({ color: 0xf2f0e8, transparent: true, opacity: 0.12 });
  const pulses = [];
  const pulseGeometry = new THREE.SphereGeometry(0.055, 12, 12);
  const corePosition = new THREE.Vector3(0, 0, 0);

  function addLink(from, to, material, pulseCount, pulseColor) {
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    universe.add(new THREE.Line(geometry, material));

    for (let i = 0; i < pulseCount; i += 1) {
      const pulseMaterial = new THREE.MeshBasicMaterial({ color: pulseColor, transparent: true, opacity: 0.95 });
      const mesh = new THREE.Mesh(pulseGeometry, pulseMaterial);
      universe.add(mesh);
      pulses.push({
        mesh,
        from: from.clone(),
        to: to.clone(),
        offset: (i + 0.35) / pulseCount,
        speed: 0.16 + (i % 3) * 0.04,
      });
    }
  }

  nodes.forEach((node, index) => {
    addLink(corePosition, node.position, linkMaterial, 1, 0xc8ff4d);
    // Between a node and the next one, with a pulse going the other way.
    const next = nodes[(index + 1) % nodes.length];
    addLink(node.position, next.position, ringLinkMaterial, 0, 0xf2f0e8);
    // A few cross links through the middle, for depth.
    if (index < nodes.length / 2) {
      const opposite = nodes[index + Math.floor(nodes.length / 2)];
      addLink(node.position, opposite.position, ringLinkMaterial, 0, 0xf2f0e8);
    }
  });

  // ---------- Star dust ----------
  let seed = 404;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const starCount = 260;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const radius = 4.2 + random() * 5.5;
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.7;
    starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({
    color: 0xd8ff8a,
    size: 0.045,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // ---------- Interaction ----------
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const spin = { x: 0.12, y: 0, targetX: 0.12, targetY: 0 };
  const drag = { active: false, moved: 0, lastX: 0, lastY: 0 };
  let hovered = null;
  let selected = null;
  let pointerInside = false;

  function setNdc(event) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    pointer.targetX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    pointer.targetY = THREE.MathUtils.clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
    ndc.set(pointer.targetX, pointer.targetY);
    return true;
  }

  function pick() {
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(
      nodes.map((node) => node.mesh),
      false,
    );
    return hits.length ? hits[0].object.userData.index : null;
  }

  function onPointerMove(event) {
    if (!setNdc(event)) return;
    pointerInside = true;

    if (drag.active) {
      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      spin.targetY += dx * 0.006;
      spin.targetX = THREE.MathUtils.clamp(spin.targetX + dy * 0.004, -0.55, 0.75);
      return;
    }

    const hit = pick();
    if (hit !== hovered) {
      hovered = hit;
      stage.classList.toggle('is-pointing', hovered !== null);
      onHover?.(hovered, event.clientX, event.clientY);
    } else if (hit !== null) {
      onHover?.(hit, event.clientX, event.clientY);
    }
  }

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag.active = true;
    drag.moved = 0;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      // Optional.
    }
  }

  function onPointerUp(event) {
    if (!drag.active) return;
    drag.active = false;
    try {
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    } catch {
      // Optional.
    }

    if (drag.moved < 7 && setNdc(event)) {
      const hit = pick();
      select(hit);
      if (hit !== null) onHover?.(hit, event.clientX, event.clientY);
    }
  }

  function onPointerLeave() {
    pointerInside = false;
    pointer.targetX = 0;
    pointer.targetY = 0;
    if (hovered !== null) {
      hovered = null;
      stage.classList.remove('is-pointing');
      onHover?.(null);
    }
  }

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('pointerleave', onPointerLeave);

  function select(index) {
    selected = index;
    stage.dispatchEvent(new CustomEvent('skills:select', { detail: { index } }));
    onSelect?.(index);
  }

  // Public helpers for the HTML buttons and the panel's project links.
  function selectByIndex(index) {
    if (index === selected) return;
    select(index);
  }

  function pulseCategoryProject(index) {
    const node = nodes[index];
    if (!node) return;
    node.mesh.scale.setScalar(1.5);
  }

  // ---------- Resize ----------
  function resize() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reduceMotion ? 1.25 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Pull the camera back on narrow screens so all nodes stay in view.
    camera.position.z = width / height < 1.05 ? 12.6 : 9.6;
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  // ---------- Loop ----------
  const timer = new THREE.Timer();
  timer.connect(document);
  let elapsed = 0;
  let rafId = 0;
  let running = false;
  let inView = true;

  function tick(timestamp) {
    rafId = requestAnimationFrame(tick);
    timer.update(timestamp);
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = reduceMotion ? 0 : (elapsed += dt);

    const ease = 1 - Math.exp(-dt * 5);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;
    spin.x += (spin.targetX - spin.x) * ease;
    spin.y += (spin.targetY - spin.y) * ease;

    universe.rotation.x = spin.x + pointer.y * 0.06;
    universe.rotation.y = spin.y + (reduceMotion ? 0 : t * 0.07) + pointer.x * 0.12;
    universe.position.y = reduceMotion ? 0 : Math.sin(t * 0.6) * 0.12;

    core.rotation.y = t * 0.35;
    core.rotation.x = t * 0.2;
    core.scale.setScalar(1 + (reduceMotion ? 0 : Math.sin(t * 1.4) * 0.05));
    coreShell.rotation.y = -t * 0.12;
    coreShell.rotation.x = t * 0.08;

    pointerLight.position.set(pointer.x * 3.2, pointer.y * 2.4, 2.6);
    pointerLight.intensity = reduceMotion ? 0 : 5.5;

    for (const node of nodes) {
      const isHover = node.index === hovered;
      const isSelected = node.index === selected;
      const target = isSelected ? 1.45 : isHover ? 1.3 : 1;
      const speed = node.mesh.scale.x + (target - node.mesh.scale.x) * (1 - Math.exp(-dt * 9));
      node.mesh.scale.setScalar(speed);
      node.mesh.rotation.y = t * 0.3 + node.index;
      node.material.emissiveIntensity = (isSelected ? 1.5 : isHover ? 1.2 : 0.6);
      node.ringMaterial.opacity = (isSelected ? 0.95 : isHover ? 0.75 : 0.4);
      const ringTarget = (isSelected ? 1.28 : isHover ? 1.16 : 1) + (reduceMotion ? 0 : Math.sin(t * 1.3 + node.index) * 0.025);
      node.ring.scale.setScalar(node.ring.scale.x + (ringTarget - node.ring.scale.x) * ease);
      node.label.material.opacity = isSelected || isHover ? 1 : 0.82;
    }

    for (const pulse of pulses) {
      const progress = reduceMotion ? pulse.offset : (t * pulse.speed + pulse.offset) % 1;
      pulse.mesh.position.lerpVectors(pulse.from, pulse.to, progress);
    }

    stars.rotation.y = t * 0.01;

    camera.position.x = pointer.x * 0.45;
    camera.position.y = 1.2 + pointer.y * 0.3;
    camera.lookAt(0, 0, 0);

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

  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    stop();
    stage.classList.add('no-webgl');
  });

  updateActivity();

  return {
    selectByIndex,
    pulseCategoryProject,
    dispose() {
      stop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', updateActivity);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      stage.removeEventListener('pointerleave', onPointerLeave);
      renderer.dispose();
    },
  };
}
