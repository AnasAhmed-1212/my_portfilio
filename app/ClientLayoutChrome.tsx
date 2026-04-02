"use client";

import dynamic from "next/dynamic";

const Navbar = dynamic(() => import("@/components/main/Navbar"), {
  ssr: false,
});

const Preloader = dynamic(() => import("@/components/main/Preloader"), {
  ssr: false,
});

const VisualEffects = dynamic(() => import("@/components/main/VisualEffects"), {
  ssr: false,
});

export default function ClientLayoutChrome() {
  return (
    <>
      <Preloader />
      <VisualEffects />
      <Navbar />
    </>
  );
}
