"use client";

import dynamic from "next/dynamic";
import SectionSkeleton from "@/components/sub/SectionSkeleton";

const Hero = dynamic(() => import("@/components/main/hero"), {
  ssr: false,
  loading: () => <SectionSkeleton label="Loading hero" />,
});

const Skills = dynamic(() => import("@/components/main/Skills"), {
  loading: () => <SectionSkeleton label="Loading skills" />,
});

const Encryption = dynamic(() => import("@/components/main/Encryption"), {
  loading: () => <SectionSkeleton label="Loading performance section" />,
});

const Projects = dynamic(() => import("@/components/main/Projects"), {
  loading: () => <SectionSkeleton label="Loading projects" />,
});

export default function HomeClientSections() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <Skills />
      <Encryption />
      <Projects />
    </div>
  );
}
