import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { DeckProduct } from '../data/products';

interface ThreeDeckDockCanvasProps {
  decks: DeckProduct[];
  scrollProgressRef: React.MutableRefObject<number>;
  stageContainerRef: React.RefObject<HTMLDivElement | null>;
  onHoverDeck: (deck: DeckProduct | null, screenPos?: { x: number; y: number }) => void;
  onSelectDeck: (deck: DeckProduct) => void;
}

interface DeckRig {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  shadowMesh: THREE.Mesh;
  rimMesh: THREE.Mesh;
  frontMesh: THREE.Mesh;
  sheenMesh: THREE.Mesh;
  aspect: number;
  currentScale: number;
  currentX: number;
  currentY: number;
  currentZ: number;
  currentRotX: number;
  currentRotY: number;
  currentRotZ: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.4)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function ThreeDeckDockCanvas({
  decks,
  scrollProgressRef,
  stageContainerRef,
  onHoverDeck,
  onSelectDeck,
}: ThreeDeckDockCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onHoverDeckRef = useRef(onHoverDeck);
  const onSelectDeckRef = useRef(onSelectDeck);

  useEffect(() => {
    onHoverDeckRef.current = onHoverDeck;
  }, [onHoverDeck]);

  useEffect(() => {
    onSelectDeckRef.current = onSelectDeck;
  }, [onSelectDeck]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageContainerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const textureLoader = new THREE.TextureLoader();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const deckRigs: DeckRig[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const baseHeight = 4.25;

    decks.forEach((deck, idx) => {
      const group = new THREE.Group();
      const defaultAspect = 0.32;
      const geo = new THREE.PlaneGeometry(baseHeight * defaultAspect, baseHeight, 1, 1);

      const tex = textureLoader.load(deck.image, (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.anisotropy = Math.min(8, maxAnisotropy);
        loadedTex.needsUpdate = true;
        const img = loadedTex.image as HTMLImageElement | undefined;
        if (img && img.width && img.height) {
          const aspect = img.width / img.height;
          const rig = deckRigs[idx];
          if (rig) {
            rig.aspect = aspect;
            const scaleX = aspect / defaultAspect;
            rig.shadowMesh.scale.set(scaleX * 1.03, 1.02, 1);
            rig.rimMesh.scale.set(scaleX * 1.015, 1.008, 1);
            rig.frontMesh.scale.set(scaleX, 1, 1);
            rig.sheenMesh.scale.set(scaleX * 0.96, 0.98, 1);
            rig.hitMesh.scale.set(scaleX * 1.08, 1.04, 1);
          }
        }
      });
      tex.colorSpace = THREE.SRGBColorSpace;

      // Layer 1: Soft back drop-shadow plane in Z-space
      const shadowMat = new THREE.MeshBasicMaterial({
        map: tex,
        color: new THREE.Color('#0D0D0D'),
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const shadowMesh = new THREE.Mesh(geo, shadowMat);
      shadowMesh.position.set(0.11, -0.15, -0.24);
      group.add(shadowMesh);

      // Layer 2: 7-Ply Maple Edge / Rim Depth Layer
      const rimMat = new THREE.MeshBasicMaterial({
        map: tex,
        color: new THREE.Color('#C49E68'),
        transparent: true,
        opacity: 0.92,
        alphaTest: 0.02,
      });
      const rimMesh = new THREE.Mesh(geo, rimMat);
      rimMesh.position.set(0, 0, -0.065);
      group.add(rimMesh);

      // Layer 3: Primary Graphic Plane
      const frontMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.02,
        toneMapped: false,
      });
      const frontMesh = new THREE.Mesh(geo, frontMat);
      frontMesh.position.set(0, 0, 0);
      group.add(frontMesh);

      // Layer 4: Subtle Lacquer Specular Sheen Layer
      const sheenMat = new THREE.MeshBasicMaterial({
        map: tex,
        color: new THREE.Color('#FFFFFF'),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sheenMesh = new THREE.Mesh(geo, sheenMat);
      sheenMesh.position.set(0, 0, 0.025);
      group.add(sheenMesh);

      // Invisible hit target for crisp raycasting
      const hitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const hitMesh = new THREE.Mesh(geo, hitMat);
      hitMesh.userData.deckIndex = idx;
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      scene.add(group);
      deckRigs.push({
        group,
        hitMesh,
        shadowMesh,
        rimMesh,
        frontMesh,
        sheenMesh,
        aspect: defaultAspect,
        currentScale: 1,
        currentX: (idx - 2) * 1.8,
        currentY: 0.15,
        currentZ: 0,
        currentRotX: 0,
        currentRotY: 0,
        currentRotZ: (2 - idx) * 0.02,
      });
    });

    // Concrete Dust Particles in 3D space
    const particleCount = 115;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleBasePos = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particlePhases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 9;
      const z = (Math.random() - 0.5) * 5 - 0.5;
      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;
      particleBasePos[i * 3] = x;
      particleBasePos[i * 3 + 1] = y;
      particleBasePos[i * 3 + 2] = z;
      particleSpeeds[i] = 0.25 + Math.random() * 0.55;
      particlePhases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      map: particleTex,
      color: new THREE.Color('#4B4A45'),
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Viewport sizing
    let width = container.clientWidth;
    let height = container.clientHeight;
    let visibleHeight = 1;
    let visibleWidth = 1;

    const updateSize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      visibleWidth = visibleHeight * camera.aspect;
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Pointer tracking + Raycaster
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(0, 0);
    const cursorState = {
      active: false,
      ndcX: 0,
      ndcY: 0,
      clientX: 0,
      clientY: 0,
    };
    let lastHoveredIdx: number | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      cursorState.active = true;
      cursorState.ndcX = nx;
      cursorState.ndcY = ny;
      cursorState.clientX = e.clientX;
      cursorState.clientY = e.clientY;
    };

    const handlePointerLeave = () => {
      cursorState.active = false;
      if (lastHoveredIdx !== null) {
        lastHoveredIdx = null;
        container.style.cursor = '';
        onHoverDeckRef.current(null);
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (scrollProgressRef.current >= 0.72) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl && targetEl.closest('button, a')) return;

      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNDC.set(nx, ny);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.deckIndex as number;
        const deck = decks[hitIdx];
        if (deck) {
          onSelectDeckRef.current(deck);
        }
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('click', handleClick);

    let rafId = 0;
    let prevTime = performance.now();
    const projVec = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const elapsed = now * 0.001;

      const p = scrollProgressRef.current;
      // Fade out canvas cleanly as decks land into HTML PedestalSlots (0.66 -> 0.78)
      const canvasAlpha = 1 - smoothstep(0.66, 0.78, p);
      canvas.style.opacity = canvasAlpha.toFixed(3);

      // Update dust particles
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const pParallaxX = cursorState.active ? -cursorState.ndcX * 0.35 : 0;
      const pParallaxY = cursorState.active ? -cursorState.ndcY * 0.2 : 0;
      for (let i = 0; i < particleCount; i++) {
        const bx = particleBasePos[i * 3];
        const by = particleBasePos[i * 3 + 1];
        const phase = particlePhases[i];
        const spd = particleSpeeds[i];
        arr[i * 3] = bx + Math.sin(elapsed * spd + phase) * 0.22 + pParallaxX;
        arr[i * 3 + 1] =
          ((by + elapsed * 0.14 * spd + 4.5) % 9) - 4.5 + pParallaxY;
      }
      posAttr.needsUpdate = true;
      particleMat.opacity = 0.32 * canvasAlpha;

      if (canvasAlpha <= 0.01) {
        if (lastHoveredIdx !== null) {
          lastHoveredIdx = null;
          container.style.cursor = '';
          onHoverDeckRef.current(null);
        }
        renderer.render(scene, camera);
        return;
      }

      // Responsive Mac Dock spacing
      const isDesktop = width >= 768;
      const heroSpacing = isDesktop
        ? Math.min(1.95, visibleWidth * 0.135)
        : Math.min(1.25, visibleWidth * 0.175);
      const lineupSpacing = isDesktop
        ? Math.min(2.15, visibleWidth * 0.155)
        : Math.min(1.2, visibleWidth * 0.17);

      const scrollT = smoothstep(0.14, 0.76, p);
      const dockActiveWeight = 1 - smoothstep(0.45, 0.72, p);
      const currentSpacing = THREE.MathUtils.lerp(heroSpacing, lineupSpacing, scrollT);

      const cursorWorldX = cursorState.ndcX * (visibleWidth * 0.5);
      const lerpFactor = 1 - Math.exp(-11 * dt);
      const baseHeroY = isDesktop ? 0.18 : 0.25;
      const baseLandedY = isDesktop ? -1.45 : -0.95;
      const heroBaseScale = isDesktop ? 1.0 : 0.68;
      const landedBaseScale = isDesktop ? 0.66 : 0.36;

      deckRigs.forEach((rig, idx) => {
        const offsetIdx = idx - 2;
        const baseX = offsetIdx * currentSpacing;

        // Subtle arc across the 5 decks when in hero
        const arcOffset = (1 - Math.pow(offsetIdx / 2, 2)) * 0.18 * (1 - scrollT);
        const baseY = THREE.MathUtils.lerp(baseHeroY, baseLandedY, scrollT) + arcOffset;

        // Mac Dock magnification & horizontal spread physics
        let influence = 0;
        let pushX = 0;
        let targetRotX = 0;
        let targetRotY = 0;

        if (cursorState.active && dockActiveWeight > 0.02) {
          const dist = Math.abs(cursorWorldX - baseX) / currentSpacing;
          // Smooth Mac Dock bell curve:
          // dist=0 -> 1.00 (1.38x), dist=1 -> 0.486 (1.185x), dist=2 -> 0.12 (1.05x)
          influence = Math.exp(-Math.pow(dist, 1.55) * 0.72);

          const deltaX = baseX - cursorWorldX;
          if (Math.abs(deltaX) > 0.01) {
            pushX =
              Math.sign(deltaX) *
              (1 - Math.exp(-dist * 1.8)) *
              Math.exp(-Math.pow(dist, 2) * 0.32) *
              0.46 *
              dockActiveWeight;
          }

          const localDX = THREE.MathUtils.clamp(
            (cursorWorldX - (baseX + pushX)) / (currentSpacing * 1.25),
            -1,
            1
          );
          const localDY = THREE.MathUtils.clamp(cursorState.ndcY, -1, 1);
          const tiltWeight = (0.3 + influence * 0.7) * dockActiveWeight;
          targetRotY = localDX * 0.38 * tiltWeight;
          targetRotX = -localDY * 0.22 * tiltWeight;
        }

        const dockScaleBoost = 1 + 0.38 * influence * dockActiveWeight;
        const baseScale = THREE.MathUtils.lerp(heroBaseScale, landedBaseScale, scrollT);
        const targetScale = baseScale * dockScaleBoost;

        const targetX = baseX + pushX;
        const targetY = baseY + influence * 0.28 * dockActiveWeight;
        const targetZ = influence * 1.45 * dockActiveWeight;
        const targetRotZ =
          (2 - idx) * 0.024 * (1 - scrollT) * (1 - influence * 0.65);

        rig.currentX = THREE.MathUtils.lerp(rig.currentX, targetX, lerpFactor);
        rig.currentY = THREE.MathUtils.lerp(rig.currentY, targetY, lerpFactor);
        rig.currentZ = THREE.MathUtils.lerp(rig.currentZ, targetZ, lerpFactor);
        rig.currentScale = THREE.MathUtils.lerp(rig.currentScale, targetScale, lerpFactor);
        rig.currentRotX = THREE.MathUtils.lerp(rig.currentRotX, targetRotX, lerpFactor);
        rig.currentRotY = THREE.MathUtils.lerp(rig.currentRotY, targetRotY, lerpFactor);
        rig.currentRotZ = THREE.MathUtils.lerp(rig.currentRotZ, targetRotZ, lerpFactor);

        rig.group.position.set(rig.currentX, rig.currentY, rig.currentZ);
        rig.group.scale.setScalar(rig.currentScale);
        rig.group.rotation.set(rig.currentRotX, rig.currentRotY, rig.currentRotZ);

        // Dynamic parallax between the 4 image layers inside each deck
        rig.shadowMesh.position.set(
          0.11 - rig.currentRotY * 0.26,
          -0.15 + rig.currentRotX * 0.2,
          -0.24
        );
        (rig.shadowMesh.material as THREE.MeshBasicMaterial).opacity =
          0.22 + influence * 0.14;
        rig.rimMesh.position.set(-rig.currentRotY * 0.08, rig.currentRotX * 0.06, -0.065);
        (rig.sheenMesh.material as THREE.MeshBasicMaterial).opacity =
          (Math.abs(rig.currentRotY) + Math.abs(rig.currentRotX)) * 0.24 * influence;
      });

      // Raycast for hover tooltip + pointer cursor
      if (cursorState.active && p < 0.72) {
        pointerNDC.set(cursorState.ndcX, cursorState.ndcY);
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.deckIndex as number;
          const rig = deckRigs[hitIdx];
          projVec.copy(rig.group.position);
          projVec.y += (baseHeight * rig.currentScale) * 0.54;
          projVec.project(camera);
          const screenX = (projVec.x * 0.5 + 0.5) * width;
          const screenY = (-projVec.y * 0.5 + 0.5) * height;
          lastHoveredIdx = hitIdx;
          container.style.cursor = 'pointer';
          onHoverDeckRef.current(decks[hitIdx], { x: screenX, y: screenY });
        } else if (lastHoveredIdx !== null) {
          lastHoveredIdx = null;
          container.style.cursor = '';
          onHoverDeckRef.current(null);
        }
      } else if (lastHoveredIdx !== null) {
        lastHoveredIdx = null;
        container.style.cursor = '';
        onHoverDeckRef.current(null);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);
      container.style.cursor = '';

      deckRigs.forEach((rig) => {
        rig.frontMesh.geometry.dispose();
        (rig.shadowMesh.material as THREE.Material).dispose();
        (rig.rimMesh.material as THREE.Material).dispose();
        (rig.frontMesh.material as THREE.Material).dispose();
        (rig.sheenMesh.material as THREE.Material).dispose();
        (rig.hitMesh.material as THREE.Material).dispose();
      });
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      renderer.dispose();
    };
  }, [decks, scrollProgressRef, stageContainerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Skateboard Deck Dock"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}
