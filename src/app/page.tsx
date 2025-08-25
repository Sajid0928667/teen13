import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { StatsSection } from "@/components/landing/stats-section";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSection />
      <StatsSection />
      <Separator className="my-12 md:my-24" />
      <HowItWorksSection />
    </div>
  );
}
