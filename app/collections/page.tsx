import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { collections, byCollection } from "@/lib/products";
import { fa } from "@/lib/format";
import { Reveal } from "@/components/Reveal";
import { IconArrowEnd } from "@/components/Icons";

export const metadata: Metadata = {
  title: "کالکشن‌ها",
  description: "کالکشن‌های فصلی ماژن ورا — زمستان ۱۴۰۴ و آتلیه نوآر.",
};

export default function CollectionsPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 lg:px-12 pt-12 lg:pt-16 pb-20 lg:pb-28">
      <Reveal>
        <span
          className="font-serif text-[0.72rem] text-muted fa-track-safe"
          style={{ letterSpacing: "0.3em" }}
        >
          MAISON&nbsp;VÉRA
        </span>
        <span className="mt-4 flex items-center gap-3 text-[0.72rem] text-brown">
          <i className="h-px w-9 bg-line" aria-hidden="true" />
          کالکشن‌ها
        </span>
        <h1 className="mt-4 text-[2rem] md:text-[2.6rem] font-bold leading-[1.45]">
          روایت‌های فصل
        </h1>
        <p className="mt-5 max-w-[62ch] text-[0.9rem] leading-8 text-ink">
          هر کالکشن ماژن ورا از یک ایده ساده آغاز می‌شود؛ یک رنگ، یک بافت،
          یک لحن. اینجا می‌توانید روایت کامل هر فصل را ببینید.
        </p>
      </Reveal>

      <div className="mt-12 space-y-14 lg:space-y-20">
        {collections.map((c, idx) => {
          const count = byCollection(c.slug).length;
          return (
            <Reveal key={c.slug} delay={idx * 0.1}>
              <article className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <Link
                  href={`/collections/${c.slug}`}
                  className={`group relative block aspect-[4/3] overflow-hidden ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={c.image}
                    alt={`کالکشن ${c.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover img-lux"
                  />
                  <div className="absolute inset-0 scrim-b" />
                  <span className="absolute bottom-5 end-6 text-[0.7rem] text-ivory/70">
                    ماژن ورا
                  </span>
                </Link>
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="text-[0.72rem] text-brown">کالکشن</span>
                  <h2 className="mt-2.5 text-[1.5rem] md:text-[1.9rem] font-bold">
                    {c.name}
                  </h2>
                  <p className="mt-4 text-[0.9rem] leading-8 text-ink max-w-[56ch]">
                    {c.description}
                  </p>
                  <p className="mt-3 text-[0.78rem] text-muted">
                    {fa(count)} قطعه در این کالکشن
                  </p>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="group mt-6 inline-flex items-center gap-2.5 text-[0.85rem] text-charcoal border border-charcoal/30 px-6 py-3 hover:bg-charcoal hover:text-ivory transition-colors duration-300"
                  >
                    مشاهده کالکشن
                    <IconArrowEnd
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
