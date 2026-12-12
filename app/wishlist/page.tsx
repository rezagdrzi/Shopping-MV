"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { getProduct } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export default function WishlistPage() {
  const { wishlist, ready } = useStore();

  if (!ready) return <div className="py-32" />;

  const saved = wishlist
    .map((slug) => getProduct(slug))
    .filter((p) => Boolean(p));

  return (
    <section className="mx-auto max-w-[1440px] px-5 lg:px-12 py-12 lg:py-16">
      <Reveal>
        <span className="text-[0.72rem] text-brown">انتخاب‌های شما</span>
        <h1 className="mt-3 text-[1.6rem] md:text-[2.1rem] font-bold">علاقه‌مندی‌ها</h1>
        {saved.length > 0 && (
          <p className="mt-2 text-[0.82rem] text-muted">
            قطعاتی که برای بعد ذخیره کرده‌اید
          </p>
        )}
      </Reveal>

      {saved.length === 0 ? (
        <div className="mt-16 py-16 text-center border border-line bg-cream">
          <p className="text-[0.95rem] text-ink">فهرست علاقه‌مندی‌های شما خالی است.</p>
          <p className="mt-3 text-[0.84rem] text-muted">
            روی نشان قلب هر محصول بزنید تا اینجا ذخیره شود.
          </p>
          <Link
            href="/new-arrivals"
            className="inline-block mt-6 bg-charcoal text-ivory px-8 py-3.5 text-[0.86rem] hover:bg-espresso transition-colors"
          >
            دیدن جدیدترین‌ها
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
          {saved.map((p) => (
            <ProductCard key={p!.slug} product={p!} />
          ))}
        </div>
      )}
    </section>
  );
}
