import { AuroraHero } from "@/components/AuroraHero";
import HorizontalScrollCarousel from "@/components/HorizontalScrollCarousel";
import {
  AtelierValues,
  BrandStatement,
  CollectionDoors,
  EditorialSection,
  MarqueeStrip,
} from "@/components/HomeSections";
import { SectionHeading } from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      {/* B — Aurora Hero (hover.dev, adapted) */}
      <AuroraHero />

      {/* quiet brand marquee */}
      <MarqueeStrip />

      {/* C — Women / Men collection doors */}
      <section className="mx-auto max-w-[1440px] px-5 lg:px-12 py-16 lg:py-24">
        <div className="mb-10 lg:mb-14 flex items-end justify-between">
          <SectionHeading
            kicker="دو دنیا، یک امضا"
            title="کالکشن‌های ماژن ورا"
            align="start"
          />
        </div>
        <CollectionDoors />
      </section>

      {/* D — New Arrivals: horizontal scroll carousel (hover.dev, exact original mechanism) */}
      <HorizontalScrollCarousel />

      {/* Brand statement */}
      <div className="bg-cream">
        <BrandStatement />
      </div>

      {/* atelier values */}
      <section className="mx-auto max-w-[1440px] px-5 lg:px-12 mt-4">
        <AtelierValues />
      </section>

      {/* E — Editorial / lookbook */}
      <div className="mx-auto max-w-[1440px] px-5 lg:px-12 pt-16 lg:pt-24 pb-16 lg:pb-24">
        <EditorialSection />
      </div>
    </>
  );
}
