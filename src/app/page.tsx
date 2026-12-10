import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { About, FAQ, Facilities, Gallery, JoinCTA, Stats } from "@/components/home/Profile";
import {
  FeaturedStands,
  FloorPlanSection,
  HoursLocation,
  Promos,
  Showcase,
  WhatsAppFlow,
} from "@/components/home/CatalogSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Stats />
      <Promos />
      <Showcase />
      <FeaturedStands />
      <WhatsAppFlow />
      <Facilities />
      <FloorPlanSection />
      <Gallery />
      <HoursLocation />
      <FAQ />
      <JoinCTA />
    </>
  );
}
