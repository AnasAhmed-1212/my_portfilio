import HeroContent from "../sub/HeraContent";

export default function Hero() {
  return (
    <section
      id="about-me"
      className="relative flex min-h-screen w-full flex-col overflow-hidden pb-16"
    >
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_0%,rgba(111,108,255,0.18),transparent_28%),radial-gradient(circle_at_20%_20%,rgba(121,249,255,0.14),transparent_24%),radial-gradient(circle_at_82%_26%,rgba(255,122,89,0.14),transparent_24%),linear-gradient(180deg,#090f24_0%,#050816_58%,#030512_100%)]" />
      <div className="absolute inset-0 z-[5] bg-[linear-gradient(180deg,rgba(3,7,18,0.08),rgba(3,7,18,0.9))]" />
      <div className="absolute inset-x-0 bottom-0 z-[6] h-40 bg-gradient-to-b from-transparent to-[#050816]" />
      <div className="pointer-events-none absolute left-[8%] top-[20%] z-[6] h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(121,249,255,0.22),transparent_70%)] blur-3xl md:h-44 md:w-44" />
      <div className="pointer-events-none absolute right-[10%] top-[14%] z-[6] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,122,89,0.18),transparent_72%)] blur-3xl md:h-56 md:w-56" />
      <HeroContent />
    </section>
  );
}
