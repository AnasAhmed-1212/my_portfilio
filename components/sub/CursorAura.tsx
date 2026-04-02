"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CursorAura() {
  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useSpring(pointerX, { stiffness: 140, damping: 24, mass: 0.5 });
  const y = useSpring(pointerY, { stiffness: 140, damping: 24, mass: 0.5 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const updateEnabled = () => setEnabled(!prefersReducedMotion && mediaQuery.matches);

    const timeoutId = window.setTimeout(updateEnabled, 0);
    mediaQuery.addEventListener("change", updateEnabled);

    return () => {
      window.clearTimeout(timeoutId);
      mediaQuery.removeEventListener("change", updateEnabled);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    function setRootPointer(clientX: number, clientY: number) {
      document.documentElement.style.setProperty("--pointer-x", `${clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${clientY}px`);
    }

    function handlePointerMove(event: PointerEvent) {
      pointerX.set(event.clientX - 160);
      pointerY.set(event.clientY - 160);
      setRootPointer(event.clientX, event.clientY);
    }

    function handlePointerLeave() {
      pointerX.set(-200);
      pointerY.set(-200);
      setRootPointer(-400, -400);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      setRootPointer(-400, -400);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[12] hidden md:block">
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(121,249,255,0.12), rgba(255,122,89,0.06) 18%, transparent 42%)",
        }}
      />
      <motion.div
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(121,249,255,0.22),rgba(255,122,89,0.1)_35%,transparent_68%)] blur-3xl"
        style={{ x, y }}
      />
    </div>
  );
}
