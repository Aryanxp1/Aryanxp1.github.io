import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCore3DProps {
  theme: 'light' | 'dark';
  reducedMotion: boolean;
}

export const HeroCore3D: React.FC<HeroCore3DProps> = ({ theme, reducedMotion }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 280;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const isDark = theme === 'dark';

    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.65 : 1.0);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x33c09e, 24, 20);
    keyLight.position.set(3.5, 3.2, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(isDark ? 0x6fc3a8 : 0x111827, 14, 20);
    rimLight.position.set(-3.8, -2.5, 3.0);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Solid Faceted Core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x111827 : 0x1e293b,
      metalness: 0.72,
      roughness: 0.25,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // 2. Crisp Bifrost Mint-Emerald Wireframe Cage
    const edgeGeo = new THREE.EdgesGeometry(coreGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x33c09e,
      transparent: true,
      opacity: 0.88,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    edgeLines.scale.setScalar(1.018);
    root.add(edgeLines);

    // 3. Dual Architectural Gimbal Rings
    const ringGeo1 = new THREE.TorusGeometry(1.68, 0.02, 16, 96);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: isDark ? 0xf9fafb : 0x111827,
      metalness: 0.75,
      roughness: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.18;
    root.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.96, 0.016, 16, 96);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x33c09e,
      metalness: 0.65,
      roughness: 0.25,
      transparent: true,
      opacity: 0.85,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.25;
    root.add(ring2);

    // 4. Coordinate Node Cloud
    const nodeCount = 90;
    const positions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.25 + (i % 3) * 0.12;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: isDark ? 0x6fc3a8 : 0x047857,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    root.add(points);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.004;
    let velY = 0.007;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetTiltY = nx * 0.35;
      targetTiltX = ny * 0.25;

      if (dragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.006;
        velX = dy * 0.006;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (reducedMotion) {
      root.rotation.set(0.35, 0.5, 0);
      renderer.render(scene, camera);
      return () => {
        container.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let rafId = 0;
    const animate = () => {
      if (!dragging) {
        velX += (0.0022 - velX) * 0.03;
        velY += (0.0055 - velY) * 0.03;
      }

      root.rotation.y += velY + (targetTiltY - root.rotation.y) * 0.015;
      root.rotation.x += velX + (targetTiltX - root.rotation.x) * 0.015;

      ring1.rotation.z += 0.0035;
      ring2.rotation.y -= 0.0045;
      points.rotation.y -= 0.0018;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, reducedMotion]);

  return (
    <div
      ref={mountRef}
      title="Drag to rotate 3D core"
      className="h-[250px] w-full cursor-grab active:cursor-grabbing sm:h-[285px]"
    />
  );
};
