"use client";

import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "framer-motion";

interface OptimizedVideoProps {
  src: string;
  className?: string;
  posterClassName?: string;
  priority?: boolean;
}

export default function OptimizedVideo({
  src,
  className,
  posterClassName,
  priority = false,
}: OptimizedVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView({
    rootMargin: priority ? "0px" : "320px 0px",
    triggerOnce: true,
    initialInView: priority,
  });

  const shouldLoad = !prefersReducedMotion && (priority || inView);

  return (
    <div ref={ref} className={className}>
      {shouldLoad ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          controls={false}
          className="optimized-video"
        >
          <source src={src} type="video/webm" />
        </video>
      ) : (
        <div
          aria-hidden="true"
          className={`h-full w-full ${posterClassName ?? "bg-white/5"}`}
        />
      )}
    </div>
  );
}
