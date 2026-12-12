import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, GENDER_LABEL, COLLECTION_LABEL } from "@/lib/products";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter(
    (p) => p.slug !== product.slug && p.gender === product.gender
  );

  return (
    <>
      {/* breadcrumb */}
      <nav
        aria-label="مسیر صفحه"
        className="mx-auto max-w-[1440px] px-5 lg:px-12 pt-6 text-[0.78rem] text-muted"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-brown transition-colors">خانه</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={product.gender === "women" ? "/women" : "/men"}
              className="hover:text-brown transition-colors"
            >
              {GENDER_LABEL[product.gender]}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-charcoal">{product.name}</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-[1440px] px-5 lg:px-12 py-8 lg:py-12">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <ProductGallery images={product.images} name={product.name} />
          </Reveal>
          <Reveal delay={0.1}>
            <ProductPurchase product={product} />
          </Reveal>
        </div>
      </section>

      {/* collections this piece belongs to */}
      {product.collections.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pb-14">
          <div className="flex flex-wrap items-center gap-3 text-[0.8rem]">
            <span className="text-muted">کالکشن:</span>
            {product.collections.map((c) => (
              <Link
                key={c}
                href={`/collections/${c}`}
                className="border border-line px-3.5 py-1.5 hover:border-brown/60 hover:text-brown transition-colors"
              >
                {COLLECTION_LABEL[c] ?? c}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pb-20 lg:pb-28">
          <Reveal className="mb-8">
            <span className="text-[0.72rem] text-brown">پیشنهاد آتلیه</span>
            <h2 className="mt-2.5 text-[1.3rem] md:text-[1.6rem] font-bold">
              قطعات هم‌لحن
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10 lg:gap-x-7">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
