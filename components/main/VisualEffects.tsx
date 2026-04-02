"use client";

import dynamic from "next/dynamic";

const StarsCanvas = dynamic(() => import("./StarBackground"), {
  ssr: false,
});

const CursorAura = dynamic(() => import("../sub/CursorAura"), {
  ssr: false,
});

export default function VisualEffects() {
  return (
    <>
      <StarsCanvas />
      <CursorAura />
    </>
  );
}
