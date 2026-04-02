"use client";

import type { MouseEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import Image from "next/image";
import InteractiveTilt from "../sub/InteractiveTilt";
import OptimizedVideo from "../sub/OptimizedVideo";

const PerformancePulse = dynamic(() => import("../sub/PerformancePulse"), {
  ssr: false,
  loading: () => (
    <div className="h-20 w-20 rounded-full border border-cyan-300/20 bg-white/5" />
  ),
});

const Encryption = () => {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const panelGlow = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(121, 249, 255, 0.24), rgba(255, 122, 89, 0.12) 28%, transparent 60%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    mouseY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  }

  function handleLeave() {
    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <section
      id="security"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="section-shell relative flex min-h-[85vh] items-center justify-center overflow-hidden py-20 md:py-32"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[40px] blur-2xl"
        style={{ background: panelGlow }}
      />
      <div className="relative z-[20] flex w-full max-w-6xl flex-col items-center gap-10">
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
        >
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300 backdrop-blur-md">
            Encryption Layer
          </span>
          <h2 className="font-display text-[34px] font-semibold leading-none text-gray-100 md:text-[52px]">
            Encryption
            <span className="section-title"> &amp; </span>
            Protection
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            A focused security section with calmer motion, clearer hierarchy,
            and messaging that reads cleanly on both desktop and mobile.
          </p>
        </motion.div>

        <InteractiveTilt className="w-full rounded-[32px]" glowClassName="opacity-100">
          <div className="glass-panel pulse-border relative mx-auto flex min-h-[520px] w-full max-w-5xl items-center justify-center overflow-hidden rounded-[28px] border border-white/10 px-4 py-8 sm:px-6 md:min-h-[560px] md:rounded-[32px] md:px-10 md:py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(121,249,255,0.13),transparent_32%),radial-gradient(circle_at_50%_32%,rgba(255,122,89,0.12),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]" />
            <div className="absolute left-6 top-8 h-16 w-16 rounded-full border border-cyan-300/20 md:left-10 md:top-10 md:h-24 md:w-24" />
            <div className="absolute right-6 top-10 h-14 w-14 rounded-full border border-orange-300/20 md:right-12 md:top-14 md:h-20 md:w-20" />
            <div className="absolute bottom-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full border border-white/8 md:bottom-16 md:h-36 md:w-36" />

            <div className="relative flex w-full max-w-2xl flex-col items-center justify-center text-center">
              <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300">
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2">
                  AES-256
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  Zero Trust
                </span>
                <span className="rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-2">
                  Live Monitoring
                </span>
              </div>

              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md md:h-48 md:w-48">
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="absolute flex h-24 w-24 items-center justify-center md:h-28 md:w-28"
                >
                  <PerformancePulse />
                </motion.div>
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360, scale: [0.98, 1.02, 0.98] }}
                  transition={{ rotate: { duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }, scale: { duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } }}
                  className="absolute h-52 w-52 rounded-full border border-cyan-300/10 md:h-64 md:w-64"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: -360, scale: [1.02, 0.98, 1.02] }}
                  transition={{ rotate: { duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }, scale: { duration: 5.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } }}
                  className="absolute h-64 w-64 rounded-full border border-orange-300/10 md:h-80 md:w-80"
                />
                <motion.div
                  className="relative flex cursor-pointer flex-col items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    y: [0, -4, 0],
                    filter: [
                      "drop-shadow(0 0 10px rgba(111,108,255,0.35))",
                      "drop-shadow(0 0 24px rgba(111,108,255,0.55))",
                      "drop-shadow(0 0 10px rgba(111,108,255,0.35))",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <div className="relative flex h-[92px] w-[92px] items-center justify-center md:h-[110px] md:w-[110px]">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                      className="absolute -top-2 z-20 md:-top-3"
                    >
                      <Image
                        src="/LockTop.png"
                        alt="Animated lock shackle"
                        width={52}
                        height={52}
                        sizes="(max-width: 768px) 42px, 52px"
                        className="h-auto w-[42px] md:w-[52px]"
                      />
                    </motion.div>
                    <Image
                      src="/LockMain.png"
                      alt="Encrypted security lock"
                      width={78}
                      height={78}
                      sizes="(max-width: 768px) 62px, 78px"
                      className="relative z-10 h-auto w-[62px] md:w-[78px]"
                    />
                  </div>
                </motion.div>
              </div>

              <div className="Welcome-box z-[20] my-6 border border-white/10 px-[15px] py-[4px] opacity-[0.95]">
                <h3 className="Welcome-text text-[12px]">Encryption</h3>
              </div>

              <p className="max-w-xl text-center text-base leading-7 text-slate-300 md:text-lg">
                Security should feel trustworthy at a glance. This layout keeps
                the atmosphere from the previous version, but gives the section
                a cleaner story about privacy, resilience, and safe delivery.
              </p>

              <p className="cursive mt-6 max-w-xl text-center text-[18px] font-medium text-gray-300 md:text-[20px]">
                End-to-end protection for the data that matters most
              </p>
            </div>
          </div>
        </InteractiveTilt>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <OptimizedVideo
          src="/encryption.webm"
          posterClassName="opacity-15"
          className="h-full w-full opacity-15"
        />
      </div>
    </section>
  );
};

export default Encryption;
