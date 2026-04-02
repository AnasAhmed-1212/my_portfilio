"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const StarsCanvas = dynamic(() => import("./StarBackground"), {
  ssr: false,
});

const CursorAura = dynamic(() => import("../sub/CursorAura"), {
  ssr: false,
});

export default function VisualEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [enableDesktopFx, setEnableDesktopFx] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setEnableDesktopFx(!prefersReducedMotion && mediaQuery.matches);

    const timeoutId = window.setTimeout(update, 0);
    mediaQuery.addEventListener("change", update);

    return () => {
      window.clearTimeout(timeoutId);
      mediaQuery.removeEventListener("change", update);
    };
  }, [prefersReducedMotion]);

  if (!enableDesktopFx) {
    return null;
  }

  return (
    <>
      <StarsCanvas />
      <CursorAura />
    </>
  );
}
