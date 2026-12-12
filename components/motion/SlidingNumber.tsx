"use client";

/* ─────────────────────────────────────────────────────────────────
   SlidingNumber — adapted from Motion-Primitives
   Source: components/core/sliding-number.tsx
   https://motion-primitives.com/docs/sliding-number
   GitHub: ibelick/motion-primitives (MIT) — © 2024 ibelick

   PRESERVED from the original (mechanism unchanged):
   • per-place Digit column: a spring-driven MotionValue holds the
     digit, ten absolutely-stacked glyphs slide by modular offset
     ((10 + n − place) % 10, wrapping ±10 rows for the shortest path)
   • spring TRANSITION {280, 18, 0.3} per digit
   • integer + decimal composition, padStart, sign handling
   • height measurement gate (render invisible until measured)

   ADAPTED for MAISON VÉRA:
   • glyphs are Persian-Indic digits (۰–۹) — the slide mechanism is
     untouched, only the rendered numerals change to match the fa-IR
     typography used across the storefront
   • the digit row is wrapped dir="ltr" by the consumer: Persian
     multi-digit numbers run left-to-right even inside RTL text
   • `react-use-measure` replaced by a 20-line local ResizeObserver
     hook (the dependency is not in this project; a new package would
     violate the no-unnecessary-dependencies constraint) — the
     measured value (bounds.height) and its use are identical
   ───────────────────────────────────────────────────────────────── */

import { useEffect, useId, useRef, useState } from "react";
import {
  type MotionValue,
  motion,
  useSpring,
  useTransform,
  motionValue,
} from "motion/react";
import { faDigits } from "@/lib/format";

const TRANSITION = {
  type: "spring" as const,
  stiffness: 280,
  damping: 18,
  mass: 0.3,
};

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/* Minimal stand-in for react-use-measure: observes one element's
   content-box height (the only measurement the original uses). */
function useElementHeight() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setHeight(entry.contentRect.height);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, height] as const;
}

function Digit({ value, place }: { value: number; place: number }) {
  const valueRoundedToPlace = Math.floor(value / place) % 10;
  const initial = motionValue(valueRoundedToPlace);
  const animatedValue = useSpring(initial, TRANSITION);

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div className="relative inline-block w-[1ch] overflow-x-visible overflow-y-clip leading-none tabular-nums">
      <div className="invisible">۰</div>
      {Array.from({ length: 10 }, (_, i) => (
        <Number key={i} mv={animatedValue} number={i} />
      ))}
    </div>
  );
}

function Number({ mv, number }: { mv: MotionValue<number>; number: number }) {
  const uniqueId = useId();
  const [ref, cellHeight] = useElementHeight();

  const y = useTransform(mv, (latest) => {
    if (!cellHeight) return 0;
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let memo = offset * cellHeight;

    if (offset > 5) {
      memo -= 10 * cellHeight;
    }

    return memo;
  });

  // don't render the animated number until we know the height
  if (!cellHeight) {
    return (
      <span ref={ref} className="invisible absolute">
        {FA_DIGITS[number]}
      </span>
    );
  }

  return (
    <motion.span
      style={{ y }}
      layoutId={`${uniqueId}-${number}`}
      className="absolute inset-0 flex items-center justify-center"
      transition={TRANSITION}
      ref={ref}
    >
      {FA_DIGITS[number]}
    </motion.span>
  );
}

type SlidingNumberProps = {
  value: number;
  padStart?: boolean;
  decimalSeparator?: string;
};

export function SlidingNumber({
  value,
  padStart = false,
  decimalSeparator = ".",
}: SlidingNumberProps) {
  const absValue = Math.abs(value);
  const [integerPart, decimalPart] = absValue.toString().split(".");
  const integerValue = parseInt(integerPart, 10);
  const paddedInteger =
    padStart && integerValue < 10 ? `0${integerPart}` : integerPart;
  const integerDigits = paddedInteger.split("");
  const integerPlaces = integerDigits.map((_, i) =>
    Math.pow(10, integerDigits.length - i - 1)
  );

  return (
    <div className="flex items-center" dir="ltr">
      {/* a11y: the sliding column contains all ten stacked glyphs, so
          announce the real value once and hide the visual column */}
      <span className="sr-only">{faDigits(value)}</span>
      <div aria-hidden="true" className="flex items-center">
        {value < 0 && "-"}
        {integerDigits.map((_, index) => (
          <Digit
            key={`pos-${integerPlaces[index]}`}
            value={integerValue}
            place={integerPlaces[index]}
          />
        ))}
        {decimalPart && (
          <>
            <span>{decimalSeparator}</span>
            {decimalPart.split("").map((_, index) => (
              <Digit
                key={`decimal-${index}`}
                value={parseInt(decimalPart, 10)}
                place={Math.pow(10, decimalPart.length - index - 1)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
