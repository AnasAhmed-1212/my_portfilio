"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface PreloaderProps {
  dismissible?: boolean;
}

const letters = "ANAS AHMED".split("");

export default function Preloader({
  dismissible = true,
}: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!dismissible) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    function finishLoading() {
      timeoutId = setTimeout(() => {
        setVisible(false);
      }, prefersReducedMotion ? 0 : 180);
    }

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (typeof finishLoading === "function") {
        window.removeEventListener("load", finishLoading);
      }
    };
  }, [dismissible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeOut" } }}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#040816]"
        >
          <div className="preloader-grid absolute inset-0 opacity-40" />
          <div className="preloader-vignette absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute h-[24rem] w-[24rem] rounded-full border border-cyan-300/10"
          />

          <div className="relative z-[2] flex w-full max-w-3xl flex-col items-center gap-6 px-6 text-center">
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300 backdrop-blur-md"
            >
              Portfolio Loading
            </motion.div>

            <div className="preloader-wordmark flex flex-nowrap whitespace-nowrap items-center justify-center gap-x-0.5 text-[1.9rem] font-black uppercase leading-none text-white sm:gap-x-1 sm:text-[4.1rem] md:text-[6rem]">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    opacity: { duration: 0.35, delay: index * 0.04 },
                    y: { duration: 0.45, delay: index * 0.05, ease: "easeOut" },
                  }}
                  className={letter === " " ? "mx-1 sm:mx-2" : "shrink-0"}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base"
            >
              Loading a motion-first portfolio with layered glow, cinematic depth,
              and tactile interactions.
            </motion.p>

            <div className="relative mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full border border-white/10 bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,rgba(121,249,255,0.95),rgba(255,122,89,0.95))]"
                initial={{ x: "-100%" }}
                animate={{ x: "90%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ width: "55%" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
