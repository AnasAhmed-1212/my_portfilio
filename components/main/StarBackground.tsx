"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import type { Points as ThreePoints } from "three";
import { useReducedMotion } from "framer-motion";

function generateSpherePoints(count: number, radius: number) {
  const points = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const distance = radius * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const index = i * 3;

    points[index] = distance * Math.sin(phi) * Math.cos(theta);
    points[index + 1] = distance * Math.sin(phi) * Math.sin(theta);
    points[index + 2] = distance * Math.cos(phi);
  }

  return points;
}

const StarBackground = () => {
  const ref = useRef<ThreePoints>(null);
  const prefersReducedMotion = useReducedMotion();
  const [starCount, setStarCount] = useState(1600);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1440px)");
    const update = () => setStarCount(mediaQuery.matches ? 2200 : 1600);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const sphere = useMemo(() => generateSpherePoints(starCount, 1.2), [starCount]);

  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion) {
      return;
    }

    ref.current.rotation.x -= delta / 32;
    ref.current.rotation.y -= delta / 42;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#dff9ff"
          size={0.0026}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => (
  <div className="fixed inset-0 z-[1] h-auto w-full opacity-90">
    <Canvas
      camera={{ position: [0, 0, 1] }}
      dpr={[1, 1.05]}
      gl={{ powerPreference: "low-power", antialias: false }}
    >
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
