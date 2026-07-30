import { ComparisonSection } from "@/components/ComparisonSection";
import { ContactSection } from "@/components/ContactSection";
import { ExteriorExperience } from "@/components/ExteriorExperience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroExperience } from "@/components/HeroExperience";
import { InteriorExperience } from "@/components/InteriorExperience";
import { MultipleOutputs } from "@/components/MultipleOutputs";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroExperience />
        <ComparisonSection />
        <ExteriorExperience />
        <InteriorExperience />
        <MultipleOutputs />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
