import { byGender, byCollection, getCollection, products, type Product } from "@/lib/products";
import { Photo, PhotoMark } from "./Photo";

export function ListingPage({ kicker, title, description, banner, bannerAlt, children }: {
  kicker: string;
  title: string;
  description?: string;
  banner?: string;
  bannerAlt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mv-shell pb-20 lg:pb-28">
      <header className="mv-listing-intro">
        <div className="mv-page-head">
          <p className="mv-kicker">{kicker}</p>
          <h1 className="mv-page-title">{title}</h1>
          {description && <p className="mt-3 max-w-[58ch] text-ink">{description}</p>}
        </div>
        {banner && <div className="mv-photo mv-listing-photo">
          <PhotoMark label="MAISON VÉRA" />
          <Photo src={banner} alt={bannerAlt ?? title} fill sizes="(max-width: 48rem) 94vw, 47vw" className="object-cover" />
        </div>}
      </header>
      {children}
    </div>
  );
}

export function productsForListing(
  kind: "women" | "men" | "new" | `collection:${string}`
): { base: Product[]; types: string[]; showGenderFilter: boolean } {
  if (kind === "women" || kind === "men") {
    const base = byGender(kind);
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
