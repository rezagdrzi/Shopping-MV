"use client";

/* ─────────────────────────────────────────────────────────────────
   Aurora Hero — adapted from hover.dev/components/heros#aurora-hero
   (original source retrieved and kept at /references/AuroraHero.jsx)

   PRESERVED from the original:
   • useMotionValue + animate() color cycling driving the aurora
   • useMotionTemplate radial-gradient background (the aurora mechanic)
   • animated border + boxShadow motion-templates on the ghost CTA
   • whileHover / whileTap scale micro-interactions

   ADAPTED for MAISON VÉRA:
   • neon palette → muted warm sand/camel/brown tones on warm espresso
   • three.js Stars canvas removed — cold starfield conflicts with the
     warm neutral art direction, and the brief requires photography to
     remain the primary focus (also avoids two heavy dependencies)
   • SaaS copy/centered layout → asymmetric RTL editorial split with
     campaign photography blended via CSS mask

   MOTION-PRIMITIVES UPGRADE (this revision):
  • headline now renders through TextEffect (components/motion/
    TextEffect.tsx — adapted from motion-primitives, MIT) with the
    per-word "fade-in-blur" stagger: each word rises and de-blurs in
    sequence. Word-level only — Persian glyph joining is untouched.
  • both CTAs are wrapped in Magnetic (components/motion/Magnetic.tsx
    — adapted from motion-primitives, MIT): the buttons lean gently
    toward the cursor with a soft spring, composing with the glass
    button's own 3D pointer tilt.

  REFINED v2 — stronger aurora presence (mechanism unchanged):
   • palette deepened to luminous champagne / amber / umber / ivory
     (still warm-neutral — no neon, no blue, no purple)
   • dark core stop lowered 42% → 32% and the color now reaches full
     saturation by 82%, widening the visible color field so the hue
     shift reads as clearly as the original component
   • new ambient glow layer reuses the SAME animated color behind the
     content — one MotionValue still drives every layer in sync
   • bottom vignette softened 0.88 → 0.6 so the aurora keeps breathing
     at the edges instead of being muted into uniform darkness
   • animate() now stops on unmount and yields to prefers-reduced-motion

   CTA INTEGRATION — client directive:
   • both hero CTAs now render the CrystalGlassButton component
     (components/CrystalGlassButton.jsx, client-provided source, used
     verbatim — no visual or behavioral edits)
   • Persian labels and destinations preserved: Link href=/women and
     /men → router.push with the same paths
   • the ghost CTA's animated border/boxShadow aurora mechanic is kept
     around the men's CTA, in sync with the same color MotionValue
   ────────────────────────────────────────────────────────────────── */

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  motion,
  animate,
} from "motion/react";
import CrystalGlassButton from "./CrystalGlassButton";
import { TextEffect } from "./motion/TextEffect";
import { Magnetic } from "./motion/Magnetic";

/* soft magnetic pull for the hero CTAs — calmer than the library
   default spring so the motion stays luxurious, never playful */
const MAGNETIC_SPRING = { stiffness: 160, damping: 16, mass: 0.4 };
const MAGNETIC_PROPS = { intensity: 0.3, range: 120, springOptions: MAGNETIC_SPRING } as const;

const COLORS_TOP = ["#e6c891", "#cf9d5f", "#9c6b3a", "#f2e3c2"];

export function AuroraHero() {
  const router = useRouter();
  const color = useMotionValue(COLORS_TOP[0]);
  const reduced = useReducedMotion();

  useEffect(() => {
    /* accessibility + efficiency: rest on champagne if the user opts
       out of motion; stop the cycle when the hero unmounts */
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const controls = animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => controls.stop();
  }, [color]);

  /* aurora core — original mechanism, richer warm tuning;
     one MotionValue drives the background, the ambient glow and the
     ghost-CTA border/shadow in perfect sync */
  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #171310 32%, ${color} 82%)`;
  const glowBackground = useMotionTemplate`radial-gradient(62% 54% at 50% 42%, ${color} 0%, transparent 70%)`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="relative overflow-hidden bg-espresso text-ivory"
      aria-label="معرفی کالکشن زمستان ماژن ورا"
    >
      {/* ambient aurora glow — same animated color, atmospheric layer
          behind the content so the middle of the hero breathes too */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none opacity-30"
        style={{ backgroundImage: glowBackground }}
      />

      {/* soft warm vignette — kept, lightened so edges stay alive */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 108%, rgba(23,19,16,0.6) 18%, transparent 62%)",
        }}
      />

      {/* scroll cue — quiet editorial pointer toward the pinned carousel */}
      <div className="hidden lg:flex absolute bottom-7 inset-x-0 z-10 justify-center pointer-events-none">
        <div className="flex flex-col items-center gap-2.5 text-ivory/45">
          <span className="text-[0.68rem]">اسکرول کنید</span>
          <span className="relative h-12 w-px bg-ivory/15 overflow-hidden">
            {!reduced && (
              <motion.span
                className="absolute top-0 left-0 h-4 w-px bg-aurora-1"
                animate={{ y: [-16, 48] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_1.05fr] items-center gap-10 lg:gap-16 min-h-[88vh] lg:min-h-[92vh] py-16 lg:py-20">
          {/* copy */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-start max-w-xl mx-auto lg:mx-0">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-block border border-aurora-1/35 text-aurora-4/90 px-4 py-1.5 text-[0.74rem] rounded-full bg-espresso/25 backdrop-blur-sm"
            >
              کالکشن زمستان ۱۴۰۴
            </motion.span>

            {/* headline — TextEffect per-word fade-in-blur stagger
                (motion-primitives mechanism, word-split for Persian) */}
            <TextEffect
              as="h1"
              per="word"
              preset="fade-in-blur"
              delay={0.08}
              speedReveal={0.62}
              speedSegment={0.78}
              segments={[
                { text: "سادگی،" },
                { text: " امضای واقعیِ ", className: "text-aurora-1" },
                { text: "لوکس بودن است" },
              ]}
              className="text-[1.9rem] sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.35] text-ivory"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[0.95rem] leading-9 text-ivory/75 max-w-[42ch]"
            >
              کالکشن زمستان ماژن ورا؛ پالتوهای پشمی، بافت‌های عمیق و
              رنگ‌هایی برگرفته از شن و زغال — برای زن و مردِ امروز.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Magnetic {...MAGNETIC_PROPS}>
                <CrystalGlassButton onClick={() => router.push("/women")}>
                  مشاهده کالکشن زنانه
                </CrystalGlassButton>
              </Magnetic>

              {/* ghost CTA — animated border/shadow mechanic from the original,
                  now floating on the same soft magnetic pull */}
              <Magnetic {...MAGNETIC_PROPS}>
                <motion.div style={{ border, boxShadow }} className="rounded-full">
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="rounded-full bg-espresso/10"
                  >
                    <CrystalGlassButton onClick={() => router.push("/men")}>
                      مشاهده کالکشن مردانه
                    </CrystalGlassButton>
                  </motion.div>
                </motion.div>
              </Magnetic>
            </motion.div>
          </div>

          {/* campaign photograph — blended into the aurora canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative justify-self-center w-full max-w-[430px] lg:max-w-[520px]"
          >
            <div className="relative aspect-[3/4] hero-photo-mask">
              <Image
                src="/images/editorial/hero.jpg"
                alt="کمپین زمستان ماژن ورا — پالتو پشمی اورال"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
            </div>
            {/* editorial caption */}
            <div className="mt-5 pt-3.5 border-t border-ivory/15 flex items-center justify-between text-[0.72rem] text-ivory/55">
              <span>پالتو پشمی اورال — قطعه امضای کالکشن</span>
              <span>زمستان ۱۴۰۴</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
