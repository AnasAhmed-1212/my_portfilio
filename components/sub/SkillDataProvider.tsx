"use client";

import Image from "next/image";
import InteractiveTilt from "./InteractiveTilt";

interface Props {
  src: string;
  width: number;
  height: number;
  name?: string;
}

const SkillDataProvider = ({ src, width, height, name }: Props) => {
  return (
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
  );
};

export default SkillDataProvider;
