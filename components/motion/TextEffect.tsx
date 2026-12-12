"use client";

/* ─────────────────────────────────────────────────────────────────
   TextEffect — adapted from Motion-Primitives
   Source: components/core/text-effect.tsx
   https://motion-primitives.com/docs/text-effect
   GitHub: ibelick/motion-primitives (MIT) — © 2024 ibelick

   PRESERVED from the original (mechanism unchanged):
   • container/item variant system with staggerChildren orchestration
   • presets: blur / fade-in-blur / scale / fade / slide
   • per = word | char | line splitting on /(\s+)/ (whitespace kept)
   • speedReveal / speedSegment / delay / trigger composition
   • AnimatePresence popLayout + sr-only source text for a11y
   • exit stagger reversed (staggerDirection: -1)

   ADAPTED for MAISON VÉRA:
   • `cn` utility removed (no clsx/tailwind-merge dependency)
   • NEW: optional `segments` prop — array of { text, className } so a
     Persian headline can colour individual words (the hero needs a
     champagne-accented phrase). Each token is word-split with the
     ORIGINAL splitter and each word keeps its token className; the
     stagger order is the logical reading order, so inline-block words
     flow right-to-left natively in the RTL document (no mirrored
     math touched).
   • per="word" is used on the site — Persian glyph joining forbids
     char-level splitting; word-level keeps ligatures intact.
   ───────────────────────────────────────────────────────────────── */

import { AnimatePresence, motion } from "motion/react";
import type {
  TargetAndTransition,
  Transition,
  Variant,
  Variants,
} from "motion/react";
import React from "react";

export type PresetType = "blur" | "fade-in-blur" | "scale" | "fade" | "slide";

export type PerType = "word" | "char" | "line";

export type TextToken = { text: string; className?: string };

export type TextEffectProps = {
  children?: string;
  segments?: TextToken[];
  per?: PerType;
  as?: keyof React.JSX.IntrinsicElements;
  variants?: {
    container?: Variants;
    item?: Variants;
  };
  className?: string;
  preset?: PresetType;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
  segmentWrapperClassName?: string;
  containerTransition?: Transition;
  segmentTransition?: Transition;
  style?: React.CSSProperties;
};

const defaultStaggerTimes: Record<PerType, number> = {
  char: 0.03,
  word: 0.05,
  line: 0.1,
};

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
  },
  exit: { opacity: 0 },
};

const presetVariants: Record<
  PresetType,
  { container: Variants; item: Variants }
> = {
  blur: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(12px)" },
      visible: { opacity: 1, filter: "blur(0px)" },
      exit: { opacity: 0, filter: "blur(12px)" },
    },
  },
  "fade-in-blur": {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
      visible: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: { opacity: 0, y: 20, filter: "blur(12px)" },
    },
  },
  scale: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, scale: 0 },
      visible: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0 },
    },
  },
  fade: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
      exit: { opacity: 0 },
    },
  },
  slide: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 20 },
    },
  },
};

/* A word (or whitespace gap) inside one token stream. */
type Segment = { text: string; className?: string; isSpace: boolean };

const splitToken = (text: string): Segment[] =>
  text.split(/(\s+)/).map((part) => ({
    text: part,
    isSpace: /^\s+$/.test(part),
  }));

const AnimationComponent: React.FC<{
  segment: Segment;
  variants: Variants;
  per: "line" | "word" | "char";
  segmentWrapperClassName?: string;
}> = React.memo(({ segment, variants, per, segmentWrapperClassName }) => {
  const content =
    per === "line" ? (
      <motion.span variants={variants} className="block">
        {segment.text}
      </motion.span>
    ) : per === "word" ? (
      <motion.span
        aria-hidden="true"
        variants={variants}
        className={`inline-block whitespace-pre${segment.className ? ` ${segment.className}` : ""}`}
      >
        {segment.text}
      </motion.span>
    ) : (
      <motion.span className="inline-block whitespace-pre">
        {segment.text.split("").map((char, charIndex) => (
          <motion.span
            key={`char-${charIndex}`}
            aria-hidden="true"
            variants={variants}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    );

  if (!segmentWrapperClassName) {
    return content;
  }

  const defaultWrapperClassName = per === "line" ? "block" : "inline-block";

  return (
    <span className={`${defaultWrapperClassName} ${segmentWrapperClassName}`}>
      {content}
    </span>
  );
});

AnimationComponent.displayName = "AnimationComponent";

const hasTransition = (
  variant?: Variant
): variant is TargetAndTransition & { transition?: Transition } => {
  if (!variant) return false;
  return typeof variant === "object" && "transition" in variant;
};

const createVariantsWithTransition = (
  baseVariants: Variants,
  transition?: Transition & { exit?: Transition }
): Variants => {
  if (!transition) return baseVariants;

  const { exit: _, ...mainTransition } = transition;

  return {
    ...baseVariants,
    visible: {
      ...baseVariants.visible,
      transition: {
        ...(hasTransition(baseVariants.visible)
          ? baseVariants.visible.transition
          : {}),
        ...mainTransition,
      },
    },
    exit: {
      ...baseVariants.exit,
      transition: {
        ...(hasTransition(baseVariants.exit)
          ? baseVariants.exit.transition
          : {}),
        ...mainTransition,
        staggerDirection: -1,
      },
    },
  };
};

export function TextEffect({
  children,
  segments,
  per = "word",
  as = "p",
  variants,
  className,
  preset = "fade",
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  segmentWrapperClassName,
  containerTransition,
  segmentTransition,
  style,
}: TextEffectProps) {
  /* token streams: coloured segments (MAISON VÉRA extension) or the
     original plain-string children */
  const tokens: TextToken[] =
    segments && segments.length > 0 ? segments : [{ text: children ?? "" }];

  const segmentsList: Segment[] =
    per === "line"
      ? tokens.flatMap((t) =>
          t.text
            .split("\n")
            .map((line) => ({
              text: line,
              className: t.className,
              isSpace: false,
            }))
        )
      : tokens.flatMap((t) =>
          splitToken(t.text).map((s) => ({
            ...s,
            className: s.isSpace ? undefined : t.className,
          }))
        );

  const fullText = tokens.map((t) => t.text).join("");

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  const baseVariants = preset
    ? presetVariants[preset]
    : { container: defaultContainerVariants, item: defaultItemVariants };

  const stagger = defaultStaggerTimes[per] / speedReveal;

  const baseDuration = 0.3 / speedSegment;

  const customStagger = hasTransition(variants?.container?.visible ?? {})
    ? (variants?.container?.visible as TargetAndTransition).transition
        ?.staggerChildren
    : undefined;

  const customDelay = hasTransition(variants?.container?.visible ?? {})
    ? (variants?.container?.visible as TargetAndTransition).transition
        ?.delayChildren
    : undefined;

  const computedVariants = {
    container: createVariantsWithTransition(
      variants?.container || baseVariants.container,
      {
        staggerChildren: customStagger ?? stagger,
        delayChildren: customDelay ?? delay,
        ...containerTransition,
        exit: {
          staggerChildren: customStagger ?? stagger,
          staggerDirection: -1,
        },
      }
    ),
    item: createVariantsWithTransition(variants?.item || baseVariants.item, {
      duration: baseDuration,
      ...segmentTransition,
    }),
  };

  return (
    <AnimatePresence mode="popLayout">
      {trigger && (
        <MotionTag
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={computedVariants.container}
          className={className}
          onAnimationComplete={onAnimationComplete}
          onAnimationStart={onAnimationStart}
          style={style}
        >
          {per !== "line" ? <span className="sr-only">{fullText}</span> : null}
          {segmentsList.map((segment, index) => (
            <AnimationComponent
              key={`${per}-${index}-${segment.text}`}
              segment={segment}
              variants={computedVariants.item}
              per={per}
              segmentWrapperClassName={segmentWrapperClassName}
            />
          ))}
        </MotionTag>
      )}
    </AnimatePresence>
  );
}
