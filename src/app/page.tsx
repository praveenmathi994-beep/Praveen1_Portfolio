import { HeroShowreel } from "@/components/hero/HeroShowreel";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";
import { Manifesto } from "@/components/sections/Manifesto";
import { Notes } from "@/components/sections/Notes";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { StandardCarousel } from "@/components/sections/StandardCarousel";

export default function HomePage() {
  return (
    <main>
      <HeroShowreel />
      <Manifesto />
      <StandardCarousel />
      <Services />
      <Process />
      <Notes />
      <ContactCTA />
      <Footer />
    </main>
  );
}
