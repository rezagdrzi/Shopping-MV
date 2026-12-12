import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections } from "@/lib/products";
import { ListingPage, productsForListing } from "@/components/ListingPage";
import { ListingView } from "@/components/ListingView";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  if (!col) return {};
  return {
    title: `کالکشن ${col.name}`,
    description: col.description,
  };
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  if (!col) notFound();

  const { base, types, showGenderFilter } = productsForListing(`collection:${slug}`);

  return (
    <ListingPage
      kicker="کالکشن‌های ماژن ورا"
      title={col.name}
      description={col.description}
      banner={col.image}
      bannerAlt={`کالکشن ${col.name} ماژن ورا`}
    >
      <ListingView base={base} types={types} showGenderFilter={showGenderFilter} />
    </ListingPage>
  );
}
