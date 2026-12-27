import { LookbookHero } from "@/components/LookbookHero";
import HorizontalScrollCarousel from "@/components/HorizontalScrollCarousel";
import { AtelierValues, CollectionDoors, EditorialSection } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <LookbookHero />
      <CollectionDoors />
      <HorizontalScrollCarousel />
      <EditorialSection />
      <AtelierValues />
    </>
  );
}
