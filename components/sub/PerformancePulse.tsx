"use client";

import Lottie from "lottie-react";
import { performancePulse } from "@/constants/performancePulse";

export default function PerformancePulse() {
  return (
    <div className="mx-auto h-20 w-20 rounded-full border border-cyan-300/20 bg-white/5 p-3 backdrop-blur-sm">
      <Lottie animationData={performancePulse} loop autoplay />
    </div>
  );
}
