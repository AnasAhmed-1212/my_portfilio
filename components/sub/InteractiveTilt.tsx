"use client";

import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

interface InteractiveTiltProps {
  children: ReactNode;
  className?: string;
  glowClassName?: string;
}

export default function InteractiveTilt({
  children,
  className = "",
  glowClassName = "",
}: InteractiveTiltProps) {
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const background = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(121, 249, 255, 0.24), rgba(255, 122, 89, 0.14) 24%, rgba(7, 10, 25, 0) 60%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;

    rotateX.set(-((y - centerY) / centerY) * 10);
    rotateY.set(((x - centerX) / centerX) * 10);
    mouseX.set((x / bounds.width) * 100);
    mouseY.set((y / bounds.height) * 100);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] ${glowClassName}`}
        style={{ background }}
      />
      <div
        className="relative h-full w-full"
        style={{ transform: "translateZ(20px)" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
