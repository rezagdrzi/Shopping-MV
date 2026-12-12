import type { Metadata } from "next";
import { byGender, byCollection, getCollection, products, type Product } from "@/lib/products";
import { ListingView } from "@/components/ListingView";
import { ParallaxBanner } from "@/components/HomeSections";
import { Reveal } from "@/components/Reveal";

/* ─── Shared listing page shell (heading + optional banner + filters) ─── */

export function ListingPage({
  kicker,
  title,
  description,
  banner,
  bannerAlt,
  children,
}: {
  kicker: string;
  title: string;
  description?: string;
  banner?: string;
  bannerAlt?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pt-14 lg:pt-20 pb-10">
        <Reveal>
          <span
            className="font-serif text-[0.72rem] text-muted fa-track-safe"
            style={{ letterSpacing: "0.3em" }}
          >
            MAISON&nbsp;VÉRA
          </span>
          <span className="mt-4 flex items-center gap-3 text-[0.72rem] text-brown">
            <i className="h-px w-9 bg-line" aria-hidden="true" />
            {kicker}
          </span>
          <h1 className="mt-4 text-[2rem] md:text-[2.6rem] font-bold leading-[1.45]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-[62ch] text-[0.9rem] leading-8 text-ink">
              {description}
            </p>
          )}
        </Reveal>
      </section>

      {banner && (
        <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pb-12">
          <Reveal>
            <ParallaxBanner src={banner} alt={bannerAlt ?? title} />
          </Reveal>
        </section>
      )}

      <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pb-20 lg:pb-28">
        {children}
      </section>
    </>
  );
}

/* helper used by listing pages to build ListingView props */
export function productsForListing(
  kind: "women" | "men" | "new" | `collection:${string}`
): { base: Product[]; types: string[]; showGenderFilter: boolean } {
  if (kind === "women") {
    const base = byGender("women");
    return { base, types: [...new Set(base.map((p) => p.type))], showGenderFilter: false };
  }
  if (kind === "men") {
    const base = byGender("men");
    return { base, types: [...new Set(base.map((p) => p.type))], showGenderFilter: false };
  }
  if (kind === "new") {
    const base = products.filter((p) => p.isNew);
    return { base, types: [...new Set(base.map((p) => p.type))], showGenderFilter: true };
  }
  const slug = kind.split(":")[1];
  const col = getCollection(slug);
  const base = col ? byCollection(slug) : [];
  return { base, types: [...new Set(base.map((p) => p.type))], showGenderFilter: false };
}
