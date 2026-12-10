import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import QRCodeImpl from 'qr.js/lib/QRCode';
import ErrorCorrectLevel from 'qr.js/lib/ErrorCorrectLevel';

const INK = 0x161a23;
const COBALT = 0x2b44e8;
const SIGNAL = 0xffd23f;

const easeOutBack = (t) => {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const buildMatrix = (value) => {
  const qr = new QRCodeImpl(-1, ErrorCorrectLevel.M);
  qr.addData(value);
  qr.make();
  return qr.modules;
};

// The 7x7 finder squares in three corners; their 3x3 centers get the brand color.
const isFinderCenter = (r, c, n) => {
  const inBox = (r0, c0) => r >= r0 + 2 && r <= r0 + 4 && c >= c0 + 2 && c <= c0 + 4;
  return inBox(0, 0) || inBox(0, n - 7) || inBox(n - 7, 0);
};

/**
 * A QR code built from 3D blocks. The blocks assemble once on load, a scan
 * line sweeps across, then the code tilts toward the pointer and the blocks
 * under it lift. Calls onError if WebGL is not available.
 */
const QRScene3D = ({ value = 'https://qr-generator-9ef5c.web.app', className = '', onError }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch (e) {
      onError?.(e);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

    // Lights
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d0dc, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-10, 22, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -22;
    key.shadow.camera.right = 22;
    key.shadow.camera.top = 22;
    key.shadow.camera.bottom = -22;
    key.shadow.radius = 4;
    key.shadow.bias = -0.0008;
    scene.add(key);

    // QR data
    const cells = buildMatrix(value);
    const n = cells.length;
    const half = (n - 1) / 2;
    const plate = n + 4; // includes the quiet zone

    const group = new THREE.Group();
    scene.add(group);

    // White card the code sits on
    const cardGeo = new THREE.BoxGeometry(plate, 0.8, plate);
    const cardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });
    const card = new THREE.Mesh(cardGeo, cardMat);
    card.position.y = -0.4;
    card.receiveShadow = true;
    card.castShadow = true;
    group.add(card);

    // Soft shadow on the "page" below the card
    const shadowGeo = new THREE.PlaneGeometry(200, 200);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const ground = new THREE.Mesh(shadowGeo, shadowMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -4.5;
    ground.receiveShadow = true;
    scene.add(ground);

    // Modules
    const blocks = [];
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (cells[r][c]) blocks.push({ r, c, accent: isFinderCenter(r, c, n) });
      }
    }
    const blockGeo = new THREE.BoxGeometry(0.94, 1, 0.94);
    blockGeo.translate(0, 0.5, 0);
    const blockMat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.05 });
    const mesh = new THREE.InstancedMesh(blockGeo, blockMat, blocks.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const ink = new THREE.Color(INK);
    const cobalt = new THREE.Color(COBALT);
    blocks.forEach((b, i) => {
      mesh.setColorAt(i, b.accent ? cobalt : ink);
      const x = b.c - half;
      const z = b.r - half;
      const dist = Math.hypot(x, z) / (half * Math.SQRT2);
      b.home = new THREE.Vector3(x, 0, z);
      b.from = new THREE.Vector3(
        x * 2.2 + (Math.random() - 0.5) * 14,
        18 + Math.random() * 22,
        z * 2.2 + (Math.random() - 0.5) * 14
      );
      b.spin = new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      b.delay = dist * 0.55 + Math.random() * 0.25;
      b.lift = 0;
    });
    group.add(mesh);

    // Scan line
    const scanGeo = new THREE.BoxGeometry(plate + 1, 0.12, 0.35);
    const scanMat = new THREE.MeshBasicMaterial({ color: SIGNAL, transparent: true, opacity: 0 });
    const scan = new THREE.Mesh(scanGeo, scanMat);
    scan.position.y = 1.6;
    group.add(scan);
    const glowMat = new THREE.MeshBasicMaterial({
      color: SIGNAL,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(plate + 1, 2.4), glowMat);
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 1.2;
    group.add(glow);

    // Sizing
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = `${w}px`;
      renderer.domElement.style.height = `${h}px`;
      camera.aspect = w / h;
      // Fit the card regardless of aspect ratio
      // The rotated card is wider than it is tall on screen, so fit both axes.
      const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
      const fitH = plate * 1.3;
      const fitW = plate * 1.75;
      const dist = Math.max(fitH / (2 * tanHalf), fitW / (2 * tanHalf * camera.aspect));
      camera.position.set(0, dist * 0.82, dist * 0.58);
      camera.lookAt(0, -1, 0);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // Pointer: tilt the code and lift the blocks under the cursor
    const pointer = { x: 0, y: 0, active: false };
    const tilt = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    const localHit = new THREE.Vector3(9999, 0, 9999);
    const ndc = new THREE.Vector2();

    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerdown', onMove);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('pointercancel', onLeave);

    // Animation loop (paused while off-screen or the tab is hidden)
    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    const ASSEMBLE = reduceMotion ? 0 : 1.5;
    const SCAN_START = ASSEMBLE + 0.15;
    const SCAN_DUR = reduceMotion ? 0 : 1.1;
    let elapsed = 0;
    let frame = null;
    let visible = true;

    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const t = elapsed;

      // Tilt toward pointer
      const targetX = pointer.active ? -pointer.y * 0.12 : 0;
      const targetY = pointer.active ? pointer.x * 0.18 : 0;
      tilt.x += (targetX - tilt.x) * 0.06;
      tilt.y += (targetY - tilt.y) * 0.06;
      const idle = reduceMotion ? 0 : Math.sin(t * 0.6) * 0.05;
      group.rotation.set(tilt.x, -0.35 + tilt.y + idle, 0);
      group.position.y = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.25;
      group.updateMatrixWorld();

      // Where the pointer lands on the card, in the card's own space
      if (pointer.active) {
        ndc.set(pointer.x, pointer.y);
        raycaster.setFromCamera(ndc, camera);
        hitPlane.normal.set(0, 1, 0).applyQuaternion(group.quaternion);
        hitPlane.constant = -hitPlane.normal.dot(group.position);
        if (raycaster.ray.intersectPlane(hitPlane, hit)) {
          localHit.copy(hit);
          group.worldToLocal(localHit);
        }
      } else {
        localHit.set(9999, 0, 9999);
      }

      for (let i = 0; i < blocks.length; i += 1) {
        const b = blocks[i];
        const p = ASSEMBLE ? clamp01((t - b.delay) / (ASSEMBLE - 0.55)) : 1;
        const e = easeOutBack(p);

        const d2 = (b.home.x - localHit.x) ** 2 + (b.home.z - localHit.z) ** 2;
        const targetLift = Math.exp(-d2 / 10) * 2.2;
        b.lift += (targetLift - b.lift) * 0.12;

        dummy.position.lerpVectors(b.from, b.home, e);
        dummy.position.y += b.lift;
        const s = 1 - e;
        dummy.rotation.set(b.spin.x * s, b.spin.y * s, b.spin.z * s);
        dummy.scale.set(1, 1 + b.lift * 0.6, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;

      // One scan sweep after the code assembles
      const sp = SCAN_DUR ? clamp01((t - SCAN_START) / SCAN_DUR) : 1;
      const scanOn = sp > 0 && sp < 1;
      const fade = Math.sin(sp * Math.PI);
      scan.position.z = -plate / 2 + sp * plate;
      glow.position.z = scan.position.z;
      scanMat.opacity = scanOn ? fade : 0;
      glowMat.opacity = scanOn ? fade * 0.35 : 0;

      renderer.render(scene, camera);
      frame = visible ? requestAnimationFrame(render) : null;
    };

    const start = () => {
      if (frame == null && visible && !document.hidden) {
        clock.getDelta();
        frame = requestAnimationFrame(render);
      }
    };
    const stop = () => {
      if (frame != null) cancelAnimationFrame(frame);
      frame = null;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerdown', onMove);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('pointercancel', onLeave);
      [cardGeo, shadowGeo, blockGeo, scanGeo, glow.geometry].forEach((g) => g.dispose());
      [cardMat, shadowMat, blockMat, scanMat, glowMat].forEach((m) => m.dispose());
      mesh.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [value, onError]);

  return (
    <div
      ref={mountRef}
      className={className}
      role="img"
      aria-label="A 3D QR code assembling from floating blocks"
    />
  );
};

export default QRScene3D;
