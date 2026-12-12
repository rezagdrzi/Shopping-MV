"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";
import { Tilt } from "./motion/Tilt";
import {
  IconArrowEnd,
  IconDiamond,
  IconFabric,
  IconNeedle,
  IconTruck,
} from "./Icons";

/* ─────────────────────────────────────────────────────────────────
   Shared: slow parallax image — drifts ±6% inside its frame while
   the frame scrolls (research: "editorial layouts with gentle
   parallax"). Disabled for prefers-reduced-motion.
   ───────────────────────────────────────────────────────────────── */
function ParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5.5%", "5.5%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        style={reduced ? undefined : { y }}
        className="absolute inset-0 scale-[1.13]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

/* ─── Quiet brand marquee — values drifting between hairlines ──── */
const MARQUEE_ITEMS = [
  "کالکشن زمستان ۱۴۰۴",
  "پشم طبیعی و کشمیر بازیافت‌شده",
  "برش و دوخت در آتلیه",
  "ارسال رایگان برای سفارش‌های ویژه",
  "مینیمال، ماندگار، بی‌صدا",
];

export function MarqueeStrip() {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-3 px-7 text-[0.73rem] text-muted">
          <IconDiamond size={10} className="text-champagne/80 shrink-0" />
          <span dir="rtl" className="whitespace-nowrap">
            {t}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="hairline-t hairline-b bg-ivory overflow-hidden py-4"
      role="marquee"
      aria-label="ارزش‌های ماژن ورا"
    >
      <div dir="ltr" className="flex w-max marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

/* ─── Two-door collection entry — staggered editorial layout ────── */
export function CollectionDoors() {
  const doors = [
    {
      href: "/women",
      index: "۰۱",
      label: "کالکشن زنانه",
      tag: "زمستان ۱۴۰۴",
      image: "/images/editorial/w-collection.jpg",
      alt: "کالکشن زنانه ماژن ورا — پالتو پشمی اورال",
    },
    {
      href: "/men",
      index: "۰۲",
      label: "کالکشن مردانه",
      tag: "زمستان ۱۴۰۴",
      image: "/images/editorial/m-collection.jpg",
      alt: "کالکشن مردانه ماژن ورا — ست تک‌رنگ مشکی",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-x-5 lg:gap-x-12 gap-y-14">
      {doors.map((d, i) => (
        <Reveal key={d.href} delay={i * 0.14} className={i === 1 ? "md:mt-20" : ""}>
          <Link href={d.href} className="group block" aria-label={d.label}>
            {/* editorial frame — Tilt (motion-primitives, MIT): the
                photograph leans subtly toward the cursor (±6°, spring
                smoothed) while the in-frame zoom keeps playing. Touch
                devices never fire mousemove, so mobile stays static. */}
            <Tilt
              rotationFactor={6}
              springOptions={{ stiffness: 180, damping: 22, mass: 0.6 }}
              className="relative aspect-[4/5] overflow-hidden img-veil"
            >
              <Image
                src={d.image}
                alt={d.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover img-lux"
              />
            </Tilt>

            {/* caption below the frame — magazine style */}
            <div className="pt-5 flex items-start justify-between gap-6">
              <div>
                <span className="flex items-center gap-3 text-[0.7rem] text-muted">
                  <span
                    className="font-serif text-brown fa-track-safe"
                    style={{ letterSpacing: "0.18em" }}
                  >
                    {d.index}
                  </span>
                  <i className="h-px w-7 bg-line" aria-hidden="true" />
                  <span>{d.tag}</span>
                </span>
                <h3 className="mt-2.5 text-[1.3rem] lg:text-[1.55rem] font-semibold leading-snug">
                  {d.label}
                </h3>
              </div>
              <span className="mt-7 flex items-center gap-2 text-[0.82rem] text-ink group-hover:text-brown transition-colors duration-300 link-lux shrink-0">
                مشاهده
                <IconArrowEnd
                  size={15}
                  className="transition-transform duration-500 group-hover:-translate-x-1.5"
                />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ─── Atelier values — three quiet promises with hairline icons ── */
export function AtelierValues() {
  const values = [
    {
      icon: IconNeedle,
      title: "دوخت آتلیه‌ای",
      text: "هر قطعه در آتلیه ما برش و دوخت می‌شود؛ با وسواسِ دست، نه سرعتِ خط تولید.",
    },
    {
      icon: IconFabric,
      title: "پارچه صادق",
      text: "پشم طبیعی، کشمیر بازیافت‌شده و کرپ سنگین؛ پارچه‌هایی که عمر می‌کنند.",
    },
    {
      icon: IconTruck,
      title: "ارسال ویژه",
      text: "تهران در ۲۴ ساعت با پیک مخصوص؛ سفارش‌های بالای ۲۰ میلیون تومان رایگان.",
    },
  ];

  return (
    <div className="hairline-t hairline-b py-12 lg:py-16">
      <div className="grid sm:grid-cols-3 gap-10 sm:gap-8">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1} className="text-center">
            <span className="mx-auto w-12 h-12 rounded-full border border-line flex items-center justify-center text-brown">
              <v.icon size={21} />
            </span>
            <h3 className="mt-4 text-[0.95rem] font-semibold">{v.title}</h3>
            <p className="mt-2.5 mx-auto max-w-[30ch] text-[0.83rem] leading-7 text-muted">
              {v.text}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ─── Full-width editorial / lookbook band with parallax ───────── */
export function EditorialSection() {
  return (
    <Reveal>
      <section className="relative" aria-label="لب‌بوک ماژن ورا">
        <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] overflow-hidden">
          <ParallaxImage
            src="/images/editorial/lookbook.jpg"
            alt="لب‌بوک زمستان ماژن ورا — پالتو بلند زغالی با شال بافت"
            sizes="100vw"
          />
          <div className="absolute inset-0 scrim-b" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-12 lg:p-16">
            <span className="flex items-center gap-3 text-[0.72rem] text-aurora-4">
              <i className="h-px w-9 bg-aurora-4/50" aria-hidden="true" />
              راستهِ آتلیه
            </span>
            <h3 className="mt-4 max-w-[26ch] text-[1.5rem] md:text-[2.3rem] lg:text-[2.7rem] font-bold leading-[1.55] text-ivory">
              هر پالتو، روایتی است از سکوت و دقت
            </h3>
            <Link
              href="/collections/zemestan-1404"
              className="group mt-6 inline-flex items-center gap-2.5 text-[0.85rem] text-ivory link-lux"
            >
              کاوش در لب‌بوک زمستان
              <IconArrowEnd
                size={15}
                className="transition-transform duration-500 group-hover:-translate-x-1.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

/* ─── Listing banner (shared with listing pages) ───────────────── */
export function ParallaxBanner({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] lg:aspect-[21/8] min-h-[250px] overflow-hidden img-veil">
      <ParallaxImage src={src} alt={alt} sizes="100vw" priority />
    </div>
  );
}

/* ─── Quiet brand statement strip between sections ─────────────── */
export function BrandStatement() {
  return (
    <Reveal className="mx-auto max-w-[1440px] px-5 lg:px-12">
      <div className="py-16 lg:py-24 text-center">
        <span className="flex items-center justify-center gap-4">
          <i className="h-px w-10 bg-line" aria-hidden="true" />
          <span
            className="font-serif text-[0.78rem] text-brown fa-track-safe"
            style={{ letterSpacing: "0.34em" }}
          >
            MAISON&nbsp;VÉRA
          </span>
          <i className="h-px w-10 bg-line" aria-hidden="true" />
        </span>
        <p className="mt-7 max-w-[54ch] mx-auto text-[1.05rem] md:text-[1.3rem] leading-[2.3] text-ink font-medium">
          ما لباس نمی‌دوزیم؛ لحن می‌سازیم. هر قطعه در آتلیه ماژن ورا با
          وسواسِ یک پارچه‌شناس قدیمی انتخاب، برش و دوخته می‌شود — بی‌صدا،
          دقیق، ماندگار.
        </p>
        <p className="mt-7 font-serif italic text-[0.92rem] text-muted">
          Simplicity is the true signature of luxury.
        </p>
      </div>
    </Reveal>
  );
}
