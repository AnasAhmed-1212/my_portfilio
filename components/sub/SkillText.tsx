"use client";

import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

const SkillText = () => {
  return (
    <div className="flex h-auto w-full max-w-3xl flex-col items-center justify-center text-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box border border-white/10 px-[10px] py-[8px] opacity-[0.95]"
      >
        <SparklesIcon className="mr-[10px] h-5 w-5 text-[#79f9ff]" />
        <h1 className="Welcome-text text-[13px]">Interactive stack overview</h1>
      </motion.div>
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="section-title mb-4 mt-4 text-center text-[34px] font-bold leading-none md:text-[46px]"
      >
        Tools arranged for speed, scale, and visual impact
      </motion.div>
      <motion.div
        variants={slideInFromRight(0.5)}
        className="mb-10 max-w-2xl text-center text-base leading-7 text-slate-300 md:text-lg"
      >
        Hover through the stack to explore the tools behind the interface, from
        front-end craft to full-stack delivery.
      </motion.div>
    </div>
  );
};

export default SkillText;
