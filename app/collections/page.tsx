import type { Metadata } from "next";
import Link from "next/link";
import { collections, byCollection } from "@/lib/products";
import { fa } from "@/lib/format";
import { Reveal } from "@/components/Reveal";
import { IconArrowEnd } from "@/components/Icons";
import { Photo, PhotoMark } from "@/components/Photo";

export const metadata: Metadata = {
  title: "کالکشن‌ها",
  description: "کالکشن‌های فصلی ماژن ورا — زمستان ۱۴۰۴ و آتلیه نوآر.",
};

export default function CollectionsPage() {
  return (
    <section className="mv-shell pt-8 pb-20 lg:pt-12 lg:pb-28">
      <header className="mv-page-head">
        <p className="mv-kicker">کالکشن‌ها</p>
        <h1 className="mv-page-title">روایت‌های فصل</h1>
        <p className="mt-3 max-w-[54ch] text-ink">هر کالکشن ماژن ورا از یک ایده ساده آغاز می‌شود؛ یک رنگ، یک بافت، یک لحن.</p>
      </header>
      <div className="mt-8 space-y-12 lg:mt-14 lg:space-y-20">
        {collections.map((collection, index) => (
          <Reveal key={collection.slug}>
            <article className="grid md:grid-cols-2 gap-4 md:gap-10 lg:gap-16 items-center">
              <Link href={`/collections/${collection.slug}`} aria-label={collection.name} className={`group mv-photo block aspect-[4/3] ${index % 2 ? "md:order-2" : ""}`}>
                <PhotoMark label={index % 2 ? "NOIR" : "HIVER"} />
                <Photo src={collection.image} alt="" fill sizes="(max-width: 48rem) 94vw, 48vw" className="object-cover img-lux" />
              </Link>
              <div className="mv-page-head">
                <p className="mv-kicker">کالکشن / {fa(index + 1)}</p>
                <h2 className="text-2xl md:text-4xl font-medium">{collection.name}</h2>
                <p className="mt-4 max-w-[48ch] text-ink">{collection.description}</p>
                <p className="mt-3 text-sm text-muted">{fa(byCollection(collection.slug).length)} قطعه در این کالکشن</p>
                <Link href={`/collections/${collection.slug}`} className="mv-text-link mt-2">مشاهده کالکشن <IconArrowEnd size={16} /></Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
