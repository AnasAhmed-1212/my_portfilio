import {
  Backend_skill,
  Frontend_skill,
  Full_stack,
  Other_skill,
  Skill_data,
} from "@/constants";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";
import OptimizedVideo from "../sub/OptimizedVideo";

const Skills = () => {
  const groups = [
    { title: "Core", items: Skill_data },
    { title: "Frontend", items: Frontend_skill },
    { title: "Backend", items: Backend_skill },
    { title: "Full Stack", items: Full_stack },
    { title: "Other", items: Other_skill },
  ];

  return (
    <section id="skills" className="relative overflow-hidden py-20 md:py-32">
      <div className="section-shell relative z-[2] flex flex-col items-center justify-center gap-8">
        <SkillText />

        <div className="grid w-full gap-6 md:gap-8">
          {groups.map((group, groupIndex) => (
            <div
              key={group.title}
              className="glass-panel pulse-border rounded-[32px] px-5 py-6 md:px-7"
            >
              <div className="mb-5 flex items-center gap-4">
                <span className="accent-line h-px flex-1" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-200">
                  {group.title}
                </h3>
                <span className="accent-line h-px flex-1" />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-5">
                {group.items.map((image, index) => (
                  <SkillDataProvider
                    key={`${group.title}-${image.skill_name}`}
                    src={image.Image}
                    width={image.width}
                    height={image.height}
                    index={index + groupIndex * 2}
                    name={image.skill_name}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-20 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(121,249,255,0.25),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-24 right-[8%] h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,122,89,0.2),transparent_70%)] blur-3xl" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1]">
        <OptimizedVideo
          src="/cards-video.webm"
          posterClassName="opacity-10"
          className="h-full w-full opacity-10"
        />
      </div>
    </section>
  );
};

export default Skills;
