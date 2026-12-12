"use client";

/* ─────────────────────────────────────────────────────────────────
   Horizontal Scroll Carousel — hover.dev
   components/carousels#horizontal-scroll-carousel
   Implemented from the EXACT original source provided by the client
   (kept verbatim at /references/HorizontalScrollCarousel.jsx).

   PRESERVED — the original scroll mechanism, unchanged:
   • useScroll({ target: targetRef })
   • useTransform(scrollYProgress, [0, 1], ["1%", "-95%"])
   • h-[300vh] section + sticky top-0 + h-screen + overflow-hidden
   • <motion.div style={{ x }}> strip driven by vertical scroll
   • Card: bg-image cover + group-hover:scale-110 + blurred title panel

   ADAPTED (authorized visual/data layer only):
   • "use client" + TypeScript types (Next.js client-component requirement)
   • cards data → 7 local editorial photographs with Persian titles
     (4 women / 3 men, warm neutral palette, portrait orientation)
   • section bg neutral-900 → espresso; title type set for Persian
   • demo Example wrapper ("Scroll down/up" spacer strips) omitted —
     the homepage sections above/below provide the scroll context

   RTL DIRECTION SCOPING — no scroll math touched:
   The site is <html dir="rtl">. In RTL, a flex strip anchors on the
   RIGHT edge and overflows LEFT, so the original LTR transform
   ["1%", "-95%"] would slide every card off-screen by ~45% progress
   (verified in-browser: pinned viewport fully empty at 75%). The
   section therefore carries dir="ltr" — the component's native
   geometry — so the ORIGINAL transform behaves exactly as in the
   hover.dev demo: strip anchors left, cards sweep right→left while
   pinned. Persian card titles set dir="rtl" on their own element
   (content-level bidi only). useScroll / useTransform / x / sticky
   / h-[300vh] / h-screen / overflow-hidden are byte-identical to the
   provided source.
   ────────────────────────────────────────────────────────────────── */

import { motion, useTransform, useScroll } from "motion/react";
import { useRef } from "react";
import { ProgressiveBlur } from "./motion/ProgressiveBlur";

type CardData = {
  url: string;
  title: string;
  id: number;
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  return (
    <section
      ref={targetRef}
      dir="ltr"
      className="relative h-[300vh] bg-espresso"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Persian section label — furniture only, outside the scroll mechanism */}
        <div
          dir="rtl"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-24 lg:pt-28"
        >
          <p className="text-[0.72rem] text-ivory/55">
            جدیدترین‌ها — کالکشن پاییز و زمستان
          </p>
        </div>

        {/* strip wrapper — the blur tracks the cards' own bottom edge
            (viewport-bottom placement would sit over empty canvas on
            tall desktop screens) */}
        <div className="relative">
          <motion.div style={{ x }} className="flex gap-4">
            {cards.map((card) => {
              return <Card card={card} key={card.id} />;
            })}
          </motion.div>

          {/* cinematic base fade — ProgressiveBlur (motion-primitives,
              MIT): a masked backdrop-filter ladder melts the card bases
              into the espresso canvas. Pure overlay: the scroll
              mechanism above is untouched. */}
          <ProgressiveBlur
            direction="bottom"
            blurLayers={6}
            blurIntensity={0.32}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
          />
        </div>
      </div>
    </section>
  );
};

const Card = ({ card }: { card: CardData }) => {
  return (
    <div
      key={card.id}
      className="group relative h-[450px] w-[450px] max-w-[82vw] overflow-hidden bg-sand"
    >
      <div
        style={{
          backgroundImage: `url(${card.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110"
      ></div>
      <div className="absolute inset-0 z-10 grid place-content-center">
        <p
          dir="rtl"
          className="fa-track-safe bg-gradient-to-br from-white/20 to-white/0 p-5 text-3xl font-bold text-ivory backdrop-blur-lg sm:p-8 sm:text-5xl"
        >
          {card.title}
        </p>
      </div>
    </div>
  );
};

export default HorizontalScrollCarousel;

const cards: CardData[] = [
  {
    url: "/images/carousel/editorial-01.jpg",
    title: "پالتو شتری",
    id: 1,
  },
  {
    url: "/images/carousel/editorial-02.jpg",
    title: "کت مردانه پشمی",
    id: 2,
  },
  {
    url: "/images/carousel/editorial-03.jpg",
    title: "بافت کرم",
    id: 3,
  },
  {
    url: "/images/carousel/editorial-04.jpg",
    title: "پالتو زمستانی",
    id: 4,
  },
  {
    url: "/images/carousel/editorial-05.jpg",
    title: "کاردیگان بافت",
    id: 5,
  },
  {
    url: "/images/carousel/editorial-06.jpg",
    title: "پیراهن ساتن",
    id: 6,
  },
  {
    url: "/images/carousel/editorial-07.jpg",
    title: "کت بلند کلاسیک",
    id: 7,
  },
];
