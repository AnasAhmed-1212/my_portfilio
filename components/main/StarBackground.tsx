"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import type { Points as ThreePoints } from "three";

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
  const sphere = useMemo(() => generateSpherePoints(5000, 1.2), []);

  useFrame((_, delta) => {
    if (!ref.current) {
      return;
    }

    ref.current.rotation.x -= delta / 14;
    ref.current.rotation.y -= delta / 20;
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
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
