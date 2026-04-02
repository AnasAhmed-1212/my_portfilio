"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";

const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
});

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
  const { ref, inView } = useInView({
    rootMargin: priority ? "0px" : "320px 0px",
    triggerOnce: true,
    initialInView: priority,
  });

  const shouldLoad = priority || inView;

  return (
    <div ref={ref} className={className}>
      {shouldLoad ? (
        <ReactPlayer
          src={src}
          playing
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          disablePictureInPicture
          controls={false}
          width="100%"
          height="100%"
          className="optimized-video"
        />
      ) : (
        <div
          aria-hidden="true"
          className={`h-full w-full ${posterClassName ?? "bg-white/5"}`}
        />
      )}
    </div>
  );
}
