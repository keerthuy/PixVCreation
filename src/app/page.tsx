import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollOrchestrator } from "@/components/layout/ScrollOrchestrator";
import { DroneFlightPath } from "@/components/layout/DroneFlightPath";
import { Cursor } from "@/components/layout/Cursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { LensRingSection } from "@/components/sections/LensRingSection";
import { ShowcaseCarousel } from "@/components/sections/ShowcaseCarousel";
import { FilmStripGallery } from "@/components/sections/FilmStripGallery";
import { Work } from "@/components/sections/Work";
import { ColorGradingSlider } from "@/components/sections/ColorGradingSlider";
import { InteractiveMoodBoard } from "@/components/sections/InteractiveMoodBoard";
import { UseCases } from "@/components/sections/UseCases";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { ShutterDivider } from "@/components/ui/ShutterDivider";
import { getSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getSiteData();

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <ScrollOrchestrator />
      <DroneFlightPath />
      <Cursor />
      <Header />
      <main id="main-content">
        <Hero content={data.hero} />
        <About content={data.about} />
        <ShutterDivider />
        <ServicesBento items={data.services} />
        <LensRingSection />
        <ShowcaseCarousel />
        <FilmStripGallery />
        <Work projects={data.projects} />
        <ColorGradingSlider />
        <InteractiveMoodBoard />
        <UseCases />
        <Testimonials initialReviews={data.reviews} />
        <Faq items={data.faq} />
        <Contact contact={data.contact} />
      </main>
      <Footer />
    </>
  );
}
