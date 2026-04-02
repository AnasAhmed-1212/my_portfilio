import HomeClientSections from "./HomeClientSections";

export const revalidate = 3600;

export default function Home() {
  return (
    <main className="h-full w-full">
      <HomeClientSections />
    </main>
  );
}
