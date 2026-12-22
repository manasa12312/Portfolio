import { MotionSync } from "@/components/providers/motion-sync";
import { Marquee } from "@/components/ui/marquee";
import { techMarquee } from "@/content/engineering";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Statement } from "@/components/sections/statement";
import { Experience } from "@/components/sections/experience";

export default function HomePage() {
  return (
    <>
      <MotionSync />
      <Hero />
      <div className="border-y border-hairline py-5">
        <Marquee items={[...techMarquee.primary, ...techMarquee.secondary]} />
      </div>
      <SelectedWork />
      <Statement />
      <Experience />
    </>
  );
}
