import { Features } from "@/sections/Features";
import { FinalCTA } from "@/sections/FinalCta";
import Hero from "@/sections/Hero";
import PricingPreview from "@/sections/PricingPreview";
import { TrainersPreview } from "@/sections/TrainersPreview";

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <PricingPreview />
      <TrainersPreview />
      <FinalCTA />
    </div>
  );
}
