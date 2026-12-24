import { About } from "@/components/About";
import { Backdrop } from "@/components/Backdrop";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { Dock } from "@/components/Dock";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Marquee } from "@/components/Marquee";
import { Preloader } from "@/components/Preloader";
import { Skills } from "@/components/Skills";
import { UniverseRail } from "@/components/UniverseRail";
import { Work } from "@/components/Work";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Experience />
      <Preloader />
      <Backdrop />
      <Cursor />
      <Dock />
      <UniverseRail />
      <main className="relative overflow-x-clip">
        <Hero />
        <div className="relative -mt-[40vh] space-y-[-3rem]">
          <Marquee items={profile.coreStack} rotate={-3} variant="coral" />
          <Marquee items={profile.builds.map((b) => b.replace(".", ""))} rotate={2} variant="ink" speed={30} />
        </div>
        <Journey />
        <Work />
        <Skills />
        <About />
      </main>
      <Contact />
    </>
  );
}
