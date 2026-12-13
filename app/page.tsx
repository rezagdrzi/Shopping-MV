import { AuroraHero } from "@/components/AuroraHero";
import HorizontalScrollCarousel from "@/components/HorizontalScrollCarousel";
import { AtelierValues, CollectionDoors, EditorialSection } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <AuroraHero />
      <CollectionDoors />
      <HorizontalScrollCarousel />
      <EditorialSection />
      <AtelierValues />
    </>
  );
}
