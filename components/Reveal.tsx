"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/* ─────────────────────────────────────────────────────────────────
   Reveal — soft editorial entrance (fade + small drift + defocus).
   Research note: premium motion = slow, sparse, purposeful. One
   gentle rise per section, eased out, fully disabled for users who
   prefer reduced motion.
   ───────────────────────────────────────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Small Persian kicker + heading pair used across sections.
   `rule` adds a hairline flourish beside the kicker (editorial). */
export function SectionHeading({
  kicker,
  title,
  align = "center",
  tone = "dark",
  rule = true,
}: {
  kicker: string;
  title: string;
  align?: "center" | "start";
  tone?: "dark" | "light";
  rule?: boolean;
}) {
  const reduced = useReducedMotion();
  const alignCls = align === "center" ? "items-center text-center" : "items-start";
  const kickerColor = tone === "dark" ? "text-brown" : "text-aurora-4";
  const titleColor = tone === "dark" ? "text-charcoal" : "text-ivory";
  const ruleColor = tone === "dark" ? "bg-line" : "bg-ivory/25";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      <span className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        {rule && <i className={`h-px w-9 ${ruleColor}`} aria-hidden="true" />}
        <span className={`text-[0.72rem] leading-none ${kickerColor}`}>{kicker}</span>
        {rule && align === "center" && (
          <i className={`h-px w-9 ${ruleColor}`} aria-hidden="true" />
        )}
      </span>
      <h2
        className={`text-[1.65rem] md:text-[2.15rem] lg:text-[2.4rem] font-semibold leading-[1.55] ${titleColor}`}
      >
        {title}
      </h2>
    </Reveal>
  );
}
