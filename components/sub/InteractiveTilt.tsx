"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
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
  const prefersReducedMotion = useReducedMotion();
  const [interactive, setInteractive] = useState(false);
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const background = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(121, 249, 255, 0.24), rgba(255, 122, 89, 0.14) 24%, rgba(7, 10, 25, 0) 60%)`;

  useEffect(() => {
    if (prefersReducedMotion) {
      setInteractive(false);
      return;
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const updateInteractive = () => setInteractive(mediaQuery.matches);

    updateInteractive();
    mediaQuery.addEventListener("change", updateInteractive);

    return () => mediaQuery.removeEventListener("change", updateInteractive);
  }, [prefersReducedMotion]);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!interactive) {
      return;
    }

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
    if (!interactive) {
      return;
    }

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
        rotateX: interactive ? rotateX : 0,
        rotateY: interactive ? rotateY : 0,
        transformStyle: interactive ? "preserve-3d" : "flat",
      }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] ${glowClassName}`}
        style={{ background: interactive ? background : "none" }}
      />
      <div
        className="relative h-full w-full"
        style={{ transform: interactive ? "translateZ(20px)" : "none" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
