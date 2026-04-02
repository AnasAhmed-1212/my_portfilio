interface SectionSkeletonProps {
  label: string;
  fullHeight?: boolean;
}

export default function SectionSkeleton({
  label,
  fullHeight = false,
}: SectionSkeletonProps) {
  return (
    <section
      className={`section-shell glass-panel rounded-[32px] px-6 py-12 text-center ${
        fullHeight ? "min-h-[70vh]" : "min-h-[280px]"
      }`}
    >
      <div className="mx-auto max-w-xl">
        <div className="Welcome-box mx-auto border border-white/10 px-[12px] py-[8px] opacity-[0.95]">
          <span className="Welcome-text text-[13px]">{label}</span>
        </div>
        <div className="mt-8 space-y-4">
          <div className="mx-auto h-4 w-48 rounded-full bg-white/10" />
          <div className="mx-auto h-4 w-72 rounded-full bg-white/8" />
          <div className="mx-auto h-40 w-full rounded-[24px] bg-white/6" />
        </div>
      </div>
    </section>
  );
}
