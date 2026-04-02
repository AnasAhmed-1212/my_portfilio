"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import InteractiveTilt from "./InteractiveTilt";

export default function HeroContent() {
  const prefersReducedMotion = useReducedMotion();
  const imageX = useSpring(0, { stiffness: 80, damping: 16 });
  const imageY = useSpring(0, { stiffness: 80, damping: 16 });

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      onMouseMove={(event) => {
        if (prefersReducedMotion) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        imageX.set((x - bounds.width / 2) * 0.03);
        imageY.set((y - bounds.height / 2) * 0.03);
      }}
      onMouseLeave={() => {
        if (prefersReducedMotion) {
          return;
        }

        imageX.set(0);
        imageY.set(0);
      }}
      className="section-shell z-[20] mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-12 px-3 pt-24 text-center md:flex-row md:gap-16 md:pt-36 md:text-left"
    >
      <div className="relative z-[2] flex h-full w-full max-w-[620px] flex-col justify-center gap-6">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box border border-white/10 px-[10px] py-[8px] opacity-[0.95]"
        >
          <SparklesIcon className="mr-[10px] h-5 w-5 text-[#79f9ff]" />
          <h1 className="Welcome-text text-[13px]">
            Full-stack developer with motion-first interfaces
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="font-display mt-4 flex h-auto w-auto max-w-[640px] flex-col gap-4 text-[2.5rem] font-black leading-[0.92] text-white sm:text-[4rem] md:text-[5.8rem]"
        >
          <span className="tracking-[-0.06em]">Anas Ahmed</span>
          <span className="max-w-none text-[0.92rem] font-semibold uppercase tracking-[0.26em] text-slate-300 sm:max-w-[11ch] md:text-[1.2rem]">
            Full Stack
            <span className="section-title"> Developer</span>
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="max-w-[560px] text-base leading-8 text-slate-300 md:text-lg"
        >
          I design and build sharp, responsive web experiences with cinematic
          depth, tactile motion, and cleaner product storytelling. Every section
          is tuned to feel intentional on both desktop and mobile.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(0.95)}
          className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {[
            { label: "Projects", value: "12+" },
            { label: "Motion-first UI", value: "Smooth" },
            { label: "Stack", value: "Full" },
          ].map((item) => (
            <div
              key={item.label}
              className="glass-panel rounded-[24px] border border-white/10 px-4 py-4 text-center sm:text-left"
            >
              <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                {item.label}
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-white">
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={slideInFromLeft(1)}
          className="mt-2 flex flex-wrap justify-center gap-4 md:justify-start"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="button-primary font-display rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white"
          >
            Explore Work
          </motion.a>
          <motion.a
            href="#skills"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="font-display rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-100 backdrop-blur-md"
          >
            View Stack
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        style={{ x: prefersReducedMotion ? 0 : imageX, y: prefersReducedMotion ? 0 : imageY }}
        className="relative z-[2] flex h-full w-full items-center justify-center"
      >
        <div className="absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(121,249,255,0.18),transparent_65%)] blur-3xl md:h-80 md:w-80" />
        <div className="absolute -right-4 top-8 hidden h-24 w-24 rounded-full border border-orange-300/20 md:block" />
        <div className="absolute -left-2 bottom-10 hidden h-20 w-20 rounded-full border border-cyan-300/20 md:block" />
        <InteractiveTilt className="glass-panel glow-ring floating-orb relative w-full max-w-[680px] rounded-[28px] p-3 sm:p-4 md:rounded-[34px] md:p-6" glowClassName="opacity-80">
          <div className="accent-line absolute inset-x-10 top-0 h-px" />
          <div className="absolute inset-0 rounded-[34px] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_30%),radial-gradient(circle_at_top,rgba(121,249,255,0.12),transparent_32%)]" />
          <Image
            src="/mainIconsdark.svg"
            alt="work icons"
            height={650}
            width={650}
            preload
            sizes="(max-width: 768px) 100vw, 610px"
            className="relative z-[2] h-auto w-full max-w-[460px] md:max-w-[610px]"
          />
          <div className="relative z-[2] mt-4 grid gap-3 border-t border-white/10 pt-4 text-center sm:text-left md:grid-cols-2">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Focus
              </div>
              <div className="mt-1 text-sm leading-6 text-slate-200">
                Scalable interfaces with motion, depth, and cleaner UX hierarchy.
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Experience
              </div>
              <div className="mt-1 text-sm leading-6 text-slate-200">
                UI systems that feel interactive before a user even clicks.
              </div>
            </div>
          </div>
        </InteractiveTilt>
      </motion.div>
    </motion.div>
  );
}
