import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { MastersPreview } from "@/components/MastersPreview";
import { ReviewsPreview } from "@/components/ReviewsPreview";
import { AIShowcase } from "@/components/AIShowcase";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FAQ } from "@/components/FAQ";
import { FloatingDecor } from "@/components/FloatingDecor";
import { ServicesMatchNote } from "@/components/ServicesMatchNote";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingDecor />
      <div className="page-shell relative z-10">
        <div className="h-[3.25rem] md:h-[3.5rem]" aria-hidden />
        <Hero />
        <div className="space-y-20 md:space-y-28 pb-16">
          <Reveal>
            <HowItWorks />
          </Reveal>
          <Reveal delay={60}>
            <ServicesGrid />
          </Reveal>
          <Reveal delay={60}>
            <ServicesMatchNote />
          </Reveal>
          <Reveal delay={60}>
            <MastersPreview />
          </Reveal>
          <Reveal delay={60}>
            <AboutSection />
          </Reveal>
          <Reveal delay={60}>
            <ReviewsPreview />
          </Reveal>
          <Reveal delay={60}>
            <FAQ />
          </Reveal>
        </div>
      </div>

      <AIShowcase />
      <Footer />
      <Header />
    </main>
  );
}
