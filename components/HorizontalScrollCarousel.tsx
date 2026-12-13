"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { IconArrowEnd } from "./Icons";
import { Photo, PhotoMark } from "./Photo";

const cards = [
  { id: 1, title: "پالتو شتری", url: "/images/carousel/editorial-01.jpg" },
  { id: 2, title: "کت مردانه پشمی", url: "/images/carousel/editorial-02.jpg" },
  { id: 3, title: "بافت کرم", url: "/images/carousel/editorial-03.jpg" },
  { id: 4, title: "پالتو زمستانی", url: "/images/carousel/editorial-04.jpg" },
  { id: 5, title: "کاردیگان بافت", url: "/images/carousel/editorial-05.jpg" },
  { id: 6, title: "پیراهن ساتن", url: "/images/carousel/editorial-06.jpg" },
  { id: 7, title: "کت بلند کلاسیک", url: "/images/carousel/editorial-07.jpg" },
];

export default function HorizontalScrollCarousel() {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={targetRef} dir="ltr" className={`scroll-editorial${reducedMotion ? " scroll-editorial--reduced" : ""}`} aria-labelledby="arrivals-title">
      <div className="scroll-editorial-viewport">
        <div dir="rtl" className="scroll-editorial-heading mv-shell">
          <div>
            <p className="mv-index" dir="ltr" lang="en">03 / NEW ARRIVALS</p>
            <h2 id="arrivals-title" className="mv-title">تازه از آتلیه</h2>
          </div>
          <Link href="/new-arrivals" className="mv-text-link">همهٔ جدیدترین‌ها <IconArrowEnd size={16} /></Link>
        </div>
        <motion.div style={reducedMotion ? undefined : { x }} className="scroll-editorial-track">
          {cards.map((card) => (
            <div key={card.id} className="scroll-editorial-card group">
              <PhotoMark label="MAISON VÉRA" />
              <Photo src={card.url} alt="" fill sizes="(max-width: 40rem) 82vw, 450px" className="object-cover img-lux" />
              <div className="scroll-editorial-card-label" dir="rtl">
                <span>{card.title}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
