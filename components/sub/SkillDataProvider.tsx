"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import InteractiveTilt from "./InteractiveTilt";

interface Props {
  src: string;
  width: number;
  height: number;
  index: number;
  name?: string;
}

const SkillDataProvider = ({ src, width, height, index, name }: Props) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.92 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  const animationDelay = 0.08;
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
    >
      <InteractiveTilt className="rounded-[24px]" glowClassName="opacity-90">
        <div className="glass-panel hover-lift flex min-h-[120px] min-w-[110px] flex-col items-center justify-center gap-3 rounded-[24px] border border-white/8 px-4 py-5 text-center">
          <Image src={src} width={width} height={height} alt={name ?? "skill image"} />
          {name ? (
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
              {name}
            </span>
          ) : null}
        </div>
      </InteractiveTilt>
    </motion.div>
  );
};

export default SkillDataProvider;
