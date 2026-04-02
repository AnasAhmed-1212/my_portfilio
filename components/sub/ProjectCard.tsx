"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import InteractiveTilt from "./InteractiveTilt";

interface Props {
  src: string | StaticImageData;
  title: string;
  description: string;
  badge?: string;
}

const ProjectCard = ({ src, title, description, badge }: Props) => {
  const prefersReducedMotion = useReducedMotion();
  const [enableHoverFx, setEnableHoverFx] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );

    const update = () => {
      setEnableHoverFx(!prefersReducedMotion && mediaQuery.matches);
    };

    const timeoutId = window.setTimeout(update, 0);
    mediaQuery.addEventListener("change", update);

    return () => {
      window.clearTimeout(timeoutId);
      mediaQuery.removeEventListener("change", update);
    };
  }, [prefersReducedMotion]);

  return (
    <InteractiveTilt className="h-full rounded-[30px]" glowClassName="opacity-90">
      <motion.article
        whileHover={enableHoverFx ? { y: -8 } : undefined}
        className="glass-panel hover-lift flex h-full flex-col overflow-hidden rounded-[30px] border border-white/10"
      >
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-[#07111f]" />
          <Image
            src={src}
            alt={title}
            width={1000}
            height={1000}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            placeholder={typeof src === "string" ? "empty" : "blur"}
            className={`h-[240px] w-full object-cover transition duration-500 ${
              enableHoverFx ? "hover:scale-105" : ""
            }`}
          />
          {badge ? (
            <span className="absolute left-4 top-4 z-[2] rounded-full border border-white/10 bg-[#081126]/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-100 backdrop-blur">
              {badge}
            </span>
          ) : null}
        </div>

        <div className="relative flex flex-1 flex-col gap-4 p-6">
          <h1 className="font-display text-2xl font-semibold text-white">{title}</h1>
          <p className="text-sm leading-7 text-slate-300">{description}</p>
          <div className="mt-auto pt-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#ffcf6e]">
            View concept
          </div>
        </div>
      </motion.article>
    </InteractiveTilt>
  );
};

export default ProjectCard;
