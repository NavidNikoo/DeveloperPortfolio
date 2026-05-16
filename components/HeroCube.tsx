"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";

type ThreeModule = typeof import("three");

type CubeMaterialSet = {
  surface: Three.MeshPhysicalMaterial;
  innerSurface: Three.MeshPhysicalMaterial;
  edges: Three.LineBasicMaterial;
  innerEdges: Three.LineBasicMaterial;
  particles: Three.PointsMaterial;
};

function getAccentRgb(): [number, number, number] {
  if (typeof window === "undefined") return [125, 166, 247];

  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-rgb")
    .trim();
  const values = raw
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((v) => Number.isFinite(v));

  if (values.length !== 3) return [125, 166, 247];
  return values as [number, number, number];
}

function makeAccentColor(THREE: ThreeModule, intensity = 1) {
  const [r, g, b] = getAccentRgb();
  return new THREE.Color(
    (r / 255) * intensity,
    (g / 255) * intensity,
    (b / 255) * intensity,
  );
}

function updateMaterialColors(
  THREE: ThreeModule,
  materials: CubeMaterialSet,
) {
  const accent = makeAccentColor(THREE);
  const subtleAccent = makeAccentColor(THREE, 0.72);

  materials.surface.color.setRGB(0.06, 0.07, 0.085);
  materials.surface.emissive.copy(subtleAccent).multiplyScalar(0.025);
  materials.innerSurface.color.setRGB(0.035, 0.043, 0.055);
  materials.innerSurface.emissive.copy(accent).multiplyScalar(0.035);
  materials.edges.color.copy(accent);
  materials.innerEdges.color.copy(subtleAccent);
  materials.particles.color.copy(accent);
}

function createParticleField(THREE: ThreeModule) {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];

  for (let i = 0; i < 46; i++) {
    const spread = 1.2;
    positions.push(
      (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * spread,
    );
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  return geometry;
}

export function HeroCube() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const container = host;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void import("three").then((THREE) => {
      if (cancelled || !container.isConnected) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0.15, 0.1, 4.2);

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      group.rotation.set(-0.28, 0.42, 0.12);
      scene.add(group);

      const ambient = new THREE.AmbientLight(0xffffff, 0.42);
      const key = new THREE.PointLight(makeAccentColor(THREE), 1.15, 8);
      key.position.set(2.5, 1.8, 3.5);
      const rim = new THREE.PointLight(0xffffff, 0.22, 7);
      rim.position.set(-2.5, -1.5, 2.4);
      scene.add(ambient, key, rim);

      const materials: CubeMaterialSet = {
        surface: new THREE.MeshPhysicalMaterial({
          transparent: true,
          opacity: 0.18,
          roughness: 0.64,
          metalness: 0.72,
          transmission: 0,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
        innerSurface: new THREE.MeshPhysicalMaterial({
          transparent: true,
          opacity: 0.08,
          roughness: 0.58,
          metalness: 0.82,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
        edges: new THREE.LineBasicMaterial({
          transparent: true,
          opacity: 0.38,
        }),
        innerEdges: new THREE.LineBasicMaterial({
          transparent: true,
          opacity: 0.18,
        }),
        particles: new THREE.PointsMaterial({
          transparent: true,
          opacity: 0.35,
          size: 0.018,
          sizeAttenuation: true,
          depthWrite: false,
        }),
      };
      updateMaterialColors(THREE, materials);

      const cubeGeometry = new THREE.BoxGeometry(1.45, 1.45, 1.45, 1, 1, 1);
      const innerGeometry = new THREE.BoxGeometry(0.92, 0.92, 0.92, 1, 1, 1);
      const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry);
      const innerEdgeGeometry = new THREE.EdgesGeometry(innerGeometry);

      const surface = new THREE.Mesh(cubeGeometry, materials.surface);
      const edges = new THREE.LineSegments(edgeGeometry, materials.edges);
      const innerSurface = new THREE.Mesh(innerGeometry, materials.innerSurface);
      const innerEdges = new THREE.LineSegments(
        innerEdgeGeometry,
        materials.innerEdges,
      );
      innerSurface.rotation.set(0.18, -0.22, 0.08);
      innerEdges.rotation.copy(innerSurface.rotation);

      const particlesGeometry = createParticleField(THREE);
      const particles = new THREE.Points(
        particlesGeometry,
        materials.particles,
      );

      group.add(surface, edges, innerSurface, innerEdges, particles);

      const grid = new THREE.GridHelper(2.4, 8);
      grid.rotation.x = Math.PI / 2;
      grid.position.z = -0.78;
      const gridMaterial = grid.material as Three.LineBasicMaterial;
      gridMaterial.transparent = true;
      gridMaterial.opacity = 0.055;
      gridMaterial.color.copy(makeAccentColor(THREE, 0.75));
      group.add(grid);

      let width = 0;
      let height = 0;
      let raf = 0;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let targetPointerX = 0;
      let targetPointerY = 0;
      let colorCheck = 0;
      let running = true;

      function resize() {
        const rect = container.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }

      const observer = new ResizeObserver(resize);
      observer.observe(container);
      resize();

      const onPointerMove = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        targetPointerX = (event.clientX - rect.left) / rect.width - 0.5;
        targetPointerY = (event.clientY - rect.top) / rect.height - 0.5;
      };
      const onPointerEnter = () => {
        hovered = true;
      };
      const onPointerLeave = () => {
        hovered = false;
        targetPointerX = 0;
        targetPointerY = 0;
      };
      const onVisibilityChange = () => {
        running = !document.hidden;
        if (running) {
          raf = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(raf);
        }
      };

      container.addEventListener("pointermove", onPointerMove, {
        passive: true,
      });
      container.addEventListener("pointerenter", onPointerEnter);
      container.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibilityChange);

      const clock = new THREE.Clock();

      function tick() {
        if (!running) return;

        const elapsed = clock.getElapsedTime();
        pointerX += (targetPointerX - pointerX) * 0.045;
        pointerY += (targetPointerY - pointerY) * 0.045;

        const speed = hovered ? 0.105 : 0.045;
        const glow = hovered ? 1.35 : 1;

        group.rotation.y += speed * 0.016;
        group.rotation.x += Math.sin(elapsed * 0.34) * 0.0009;
        group.position.y = Math.sin(elapsed * 0.55) * 0.035;
        group.position.x = pointerX * 0.12;
        group.position.z = pointerY * 0.08;

        innerSurface.rotation.y -= speed * 0.012;
        innerEdges.rotation.copy(innerSurface.rotation);
        particles.rotation.y += 0.012 * 0.016;

        materials.edges.opacity = THREE.MathUtils.lerp(
          materials.edges.opacity,
          hovered ? 0.55 : 0.38,
          0.06,
        );
        materials.innerEdges.opacity = THREE.MathUtils.lerp(
          materials.innerEdges.opacity,
          hovered ? 0.28 : 0.18,
          0.06,
        );
        materials.particles.opacity = THREE.MathUtils.lerp(
          materials.particles.opacity,
          hovered ? 0.48 : 0.35,
          0.06,
        );
        key.intensity = THREE.MathUtils.lerp(key.intensity, 1.15 * glow, 0.04);

        colorCheck += 1;
        if (colorCheck % 90 === 0) {
          updateMaterialColors(THREE, materials);
          key.color.copy(makeAccentColor(THREE));
          gridMaterial.color.copy(makeAccentColor(THREE, 0.75));
        }

        renderer.render(scene, camera);

        if (!reducedMotion) {
          raf = requestAnimationFrame(tick);
        }
      }

      tick();

      cleanup = () => {
        running = false;
        cancelAnimationFrame(raf);
        observer.disconnect();
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerenter", onPointerEnter);
        container.removeEventListener("pointerleave", onPointerLeave);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }

        cubeGeometry.dispose();
        innerGeometry.dispose();
        edgeGeometry.dispose();
        innerEdgeGeometry.dispose();
        particlesGeometry.dispose();
        grid.geometry.dispose();
        materials.surface.dispose();
        materials.innerSurface.dispose();
        materials.edges.dispose();
        materials.innerEdges.dispose();
        materials.particles.dispose();
        gridMaterial.dispose();
        renderer.dispose();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="group pointer-events-auto absolute right-[-4rem] top-[8%] z-0 hidden h-[360px] w-[360px] opacity-70 mix-blend-screen transition-opacity duration-700 hover:opacity-90 md:block lg:right-[-2rem] xl:right-[2rem]"
    >
      <div className="pointer-events-none absolute inset-8 rounded-[2rem] border border-accent/10 bg-accent/[0.025] shadow-[0_0_90px_-38px_rgba(var(--accent-rgb),0.9)] backdrop-blur-[1px]" />
    </div>
  );
}
