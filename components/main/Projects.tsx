import cardImage from "@/public/CardImage.png";
import nextWebsite from "@/public/NextWebsite.png";
import spaceWebsite from "@/public/SpaceWebsite.png";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <section
      className="section-shell flex flex-col items-center justify-center py-24 md:py-32"
      id="projects"
    >
      <div className="Welcome-box border border-white/10 px-[10px] py-[8px] opacity-[0.95]">
        <h1 className="Welcome-text text-[13px]">Selected builds</h1>
      </div>
      <h1 className="section-title py-6 text-center text-[2rem] font-semibold leading-tight sm:text-[2.5rem] md:py-8 md:text-[52px]">
        Projects with a more cinematic feel
      </h1>
      <p className="max-w-2xl text-center text-base leading-7 text-slate-300 md:text-lg">
        A few featured explorations focused on motion, interaction, and polished
        front-end delivery.
      </p>
      <div className="mt-10 grid h-full w-full gap-6 md:mt-12 md:gap-8 md:grid-cols-3">
        <ProjectCard
          src={nextWebsite}
          title="Modern Next.js Portfolio"
          badge="Launch"
          description="A sharp one-page portfolio experience with animated reveals, tactile hover states, and a layout tuned for scroll rhythm."
        />
        <ProjectCard
          src={cardImage}
          title="Interactive Card System"
          badge="Interface"
          description="A modular card language for product showcases, mixing depth, contrast, and pointer-reactive glow to make content feel physical."
        />
        <ProjectCard
          src={spaceWebsite}
          title="Space-Driven Landing Page"
          badge="Visual"
          description="A cosmic themed landing page with layered atmospherics, rich color balance, and movement designed to feel immersive on desktop and mobile."
        />
      </div>
    </section>
  );
};

export default Projects;
