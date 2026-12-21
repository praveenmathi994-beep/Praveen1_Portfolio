import { HeroShowreel } from "@/components/hero/HeroShowreel";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";
import { Manifesto } from "@/components/sections/Manifesto";
import { WorksSection } from "@/components/sections/WorksSection";

export default function HomePage() {
  return (
    <main>
      <HeroShowreel />
      <Manifesto />
      <WorksSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}
