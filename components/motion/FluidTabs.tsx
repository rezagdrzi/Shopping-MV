"use client";

/* ─────────────────────────────────────────────────────────────────
   FluidTabs — adapted from Watermelon UI
   Source: src/components/watermelon-ui/fluid-tabs-base.tsx
   https://ui.watermelon.sh/animated-components (Animated Navigation · Fluid Tabs)
   GitHub: WatermelonCorp/watermellon-registry (MIT)
   © 2025-present Watermelon Contributors

   PRESERVED from the original (mechanism unchanged):
   • the active pill is a motion element with layoutId — it physically
     slides between tabs with spring {stiffness: 280, damping: 25, mass: 0.8}
   • activation "blur flick": the label filters blur(0px)→blur(4px)→
     blur(0px) when it becomes active (spring-scale micro on the icon
     slot dropped — the control is text-only here)
   • button → [absolute pill behind, relative z-10 label] structure

   ADAPTED for MAISON VÉRA:
   • uncontrolled demo state → fully controlled component
     (value / onChange) so commerce logic keeps owning the selection
   • react-icons slots removed — plain Persian text labels (no new deps)
   • restyled to the existing chip language: rounded-full, hairline
     border-line, charcoal pill with ivory text (matches the size
     chips this component replaces 1:1 — same paddings and type size)
   • RTL: the pill uses absolute inset-0 (direction-agnostic) and the
     tab row flows in natural RTL order; no positional math touched
   ───────────────────────────────────────────────────────────────── */

import { useId, type FC } from "react";
import { motion } from "motion/react";

export interface FluidTabItem {
  id: string;
  label: string;
}

interface FluidTabsProps {
  items: FluidTabItem[];
  value: string;
  onChange?: (id: string) => void;
  ariaLabel?: string;
}

const SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 25,
  mass: 0.8,
};

export const FluidTabs: FC<FluidTabsProps> = ({
  items,
  value,
  onChange,
  ariaLabel,
}) => {
  const pillId = useId(); // scoped: pills never fly between instances

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {items.map((tab) => {
        const isActive = value === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onChange?.(tab.id)}
            aria-pressed={isActive}
            className="group relative min-w-[52px] rounded-full px-4 py-2.5 outline-none border transition-colors duration-300 border-line"
          >
            {isActive && (
              <motion.div
                layoutId={pillId}
                transition={SPRING}
                className="absolute inset-0 rounded-full border border-charcoal bg-charcoal"
              />
            )}

            <motion.span
              transition={{ duration: 0.3, ease: "easeOut" }}
              animate={{
                filter: isActive
                  ? ["blur(0px)", "blur(3px)", "blur(0px)"]
                  : "blur(0px)",
              }}
              className={`relative z-10 block text-center text-[0.84rem] leading-6 transition-colors duration-300 ${
                isActive ? "text-ivory" : "text-charcoal"
              }`}
            >
              {tab.label}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
};
