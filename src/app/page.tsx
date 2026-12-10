import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import {
  CategoryTiles,
  FeaturedStands,
  FloorPlanSection,
  HowItWorks,
  Location,
  PopularMenu,
  WhyUs,
} from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <CategoryTiles />
      <FeaturedStands />
      <PopularMenu />
      <FloorPlanSection />
      <HowItWorks />
      <WhyUs />
      <Location />
    </>
  );
}
