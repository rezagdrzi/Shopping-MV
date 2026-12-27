"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { fa } from "@/lib/format";
import { IconArrowEnd } from "./Icons";
import styles from "./LookbookHero.module.css";

const looks = [
  { title: "سرمه‌ای و خاکی", piece: "ژاکت کتان بندر", detail: "کتان ضخیم با برش آزاد." },
  { title: "آجر و کتان", piece: "کت کار آجری", detail: "کتان آجری با سه جیب روکار." },
  { title: "لایه‌های شنی", piece: "اورشرت شنی", detail: "جناغی شسته با یقهٔ کلاسیک." },
  { title: "کارگاه شب", piece: "سرهمی کار", detail: "کتان سرمه‌ای با دکمهٔ برنجی." },
  { title: "کتان روشن", piece: "ژاکت زیپ‌دار شیری", detail: "کتان سبک با زیپ کامل و دو جیب." },
  { title: "خاک سرخ", piece: "اورشرت آجری", detail: "پنبهٔ برس‌خورده با وزن ژاکت." },
] as const;

const poses = [
  // Left edge of the stage to the foreground, followed by the exit.
  { x: -9, lift: 16, scale: 0.38, opacity: 0 },
  { x: 7, lift: 14, scale: 0.44, opacity: 0.48 },
  { x: 21, lift: 11, scale: 0.55, opacity: 0.82 },
  { x: 39, lift: 9.5, scale: 0.64, opacity: 0.97 },
  { x: 59, lift: 6, scale: 0.8, opacity: 1 },
  { x: 81, lift: 0, scale: 1, opacity: 1 },
  { x: 117, lift: -1, scale: 1.07, opacity: 0 },
];

const front = poses.length - 2;
const last = looks.length - 1;
const scrollSteps = last + 0.28;
const manualQuery = "(prefers-reduced-motion: reduce), (max-height: 34rem)";
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

function modelPose(index: number, progress: number) {
  const position = clamp(front + progress - index, 0, poses.length - 1);
  const lower = Math.floor(position);
  const from = poses[lower];
  const to = poses[Math.ceil(position)];
  const fraction = position - lower;
  const eased = fraction * fraction * (3 - 2 * fraction);
  return {
    "--x": `${mix(from.x, to.x, eased)}%`,
    "--lift": `${mix(from.lift, to.lift, eased)}%`,
    "--scale": mix(from.scale, to.scale, eased),
    opacity: mix(from.opacity, to.opacity, eased),
    zIndex: position > front ? 1 : lower + 2,
  } satisfies Record<string, number | string>;
}

export function LookbookHero() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const models = useRef<(HTMLDivElement | null)[]>([]);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const look = looks[active];

  function show(next: number) {
    if (progress.current === next) return;
    progress.current = next;
    models.current.forEach((element, index) => {
      if (!element) return;
      const pose = modelPose(index, next);
      element.style.setProperty("--x", pose["--x"]);
      element.style.setProperty("--lift", pose["--lift"]);
      element.style.setProperty("--scale", String(pose["--scale"]));
      element.style.opacity = String(pose.opacity);
      element.style.zIndex = String(pose.zIndex);
    });
    setActive(Math.round(next));
  }

  useEffect(() => {
    const root = section.current!;
    const sticky = frame.current!;
    const manual = window.matchMedia(manualQuery);
    let request = 0;
    let stickyTop = 0;
    let distance = 0;

    const update = () => {
      request = 0;
      if (manual.matches || distance <= 0) return;
      const traveled = stickyTop - root.getBoundingClientRect().top;
      show(clamp(traveled / distance * scrollSteps, 0, last));
    };
    const schedule = () => {
      if (!request) request = window.requestAnimationFrame(update);
    };
    const measure = () => {
      stickyTop = parseFloat(window.getComputedStyle(sticky).top) || 0;
      distance = root.offsetHeight - sticky.offsetHeight;
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(sticky);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    manual.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      manual.removeEventListener("change", measure);
      window.cancelAnimationFrame(request);
    };
  }, []);

  function select(index: number) {
    const root = section.current;
    const sticky = frame.current;
    if (!root || !sticky) return;
    if (window.matchMedia(manualQuery).matches) {
      show(index);
      return;
    }

    const top = parseFloat(window.getComputedStyle(sticky).top);
    const distance = root.offsetHeight - sticky.offsetHeight;
    const start = window.scrollY + root.getBoundingClientRect().top - top;
    window.scrollTo({ top: start + distance * index / scrollSteps, behavior: "smooth" });
  }

  return (
    <section
      ref={section}
      className={`mv-shell ${styles.section}`}
      style={{ "--look-steps": scrollSteps } as CSSProperties}
      aria-labelledby="lookbook-title"
    >
      <div ref={frame} className={styles.frame}>
        <div className={styles.stage}>
          <div className={styles.intro}>
            <p className="mv-kicker">لوک‌بوک ماژن ورا</p>
            <h1 id="lookbook-title">فرمِ ماندگار</h1>
            <p>شش استایل با الهام از لباس کار</p>
          </div>

          <div className={styles.runway} aria-hidden="true">
            {looks.map(({ title }, index) => (
              <div
                key={title}
                ref={(element) => { models.current[index] = element; }}
                className={styles.model}
                style={modelPose(index, 0) as CSSProperties}
                data-look={index + 1}
              >
                {/* Pre-cropped transparent images preserve the foot position when scaled. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/lookbook/look-${index + 1}.webp`} alt="" fetchPriority={index === 0 ? "high" : "auto"} draggable={false} />
              </div>
            ))}
          </div>

          <div className={styles.navigation}>
            <div className={styles.steps} role="group" aria-label="انتخاب استایل">
              {looks.map(({ title }, index) => (
                <button
                  type="button"
                  key={title}
                  aria-label={`استایل ${fa(index + 1)}، ${title}`}
                  aria-current={index === active ? "step" : undefined}
                  onClick={() => select(index)}
                />
              ))}
            </div>
            <span className={styles.scrollHint}>
              {active === last ? "ادامهٔ صفحه" : "برای دیدن استایل‌ها اسکرول کنید"} <span aria-hidden="true">↓</span>
            </span>
          </div>
        </div>

        <aside className={styles.panel} aria-labelledby="lookbook-details">
          <div className={styles.panelHeading}>
            <h2 id="lookbook-details">جزئیات استایل</h2>
            <span>{fa(active + 1)} از {fa(looks.length)}</span>
          </div>
          <div className={styles.piece} data-active-look={active + 1}>
            <div className={styles.piecePhoto}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/lookbook/piece-${active + 1}.webp`} alt="" />
            </div>
            <div className={styles.pieceCopy}>
              <h3>{look.title}</h3>
              <p>{look.piece}</p>
              <p className={styles.detail}>{look.detail}</p>
            </div>
          </div>
          <Link href="/collections/zemestan-1404" className={`mv-text-link ${styles.collection}`}>
            کشف کالکشن زمستان <IconArrowEnd size={15} />
          </Link>
        </aside>
      </div>
    </section>
  );
}
