import dynamic from "next/dynamic";
import Hero from "@/components/main/hero";
import SectionSkeleton from "@/components/sub/SectionSkeleton";

const Skills = dynamic(() => import("@/components/main/Skills"), {
  loading: () => <SectionSkeleton label="Loading skills" />,
});

const Encryption = dynamic(() => import("@/components/main/Encryption"), {
  loading: () => <SectionSkeleton label="Loading performance section" />,
});

const Projects = dynamic(() => import("@/components/main/Projects"), {
  loading: () => <SectionSkeleton label="Loading projects" />,
});

export const revalidate = 3600;

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <Skills />
        <Encryption />
        <Projects />
      </div>
    </main>
  );
}
