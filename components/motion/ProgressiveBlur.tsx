"use client";

/* ─────────────────────────────────────────────────────────────────
   ProgressiveBlur — adapted from Motion-Primitives
   Source: components/core/progressive-blur.tsx
   https://motion-primitives.com/docs/progressive-blur
   GitHub: ibelick/motion-primitives (MIT) — © 2024 ibelick

   PRESERVED from the original (mechanism unchanged):
   • a ladder of stacked layers, each masked by a linear gradient and
     carrying an increasing backdrop-filter blur (index × blurIntensity)
   • direction → gradient-angle mapping (top/right/bottom/left)
   • gradient stops generated from segmentSize = 1/(blurLayers+1)

   ADAPTED for MAISON VÉRA:
   • `cn` utility removed (template strings instead — no new deps)
   • the ambient MotionProps spread is dropped; the overlay is fully
     static here (it sits as a fixed decorative veil on the pinned
     carousel), so the layers are plain divs — visually identical
   ───────────────────────────────────────────────────────────────── */

export const GRADIENT_ANGLES = {
  top: 0,
  right: 90,
  bottom: 180,
  left: 270,
};

export type ProgressiveBlurProps = {
  direction?: keyof typeof GRADIENT_ANGLES;
  blurLayers?: number;
  className?: string;
  blurIntensity?: number;
};

export function ProgressiveBlur({
  direction = "bottom",
  blurLayers = 8,
  className,
  blurIntensity = 0.25,
}: ProgressiveBlurProps) {
  const layers = Math.max(blurLayers, 2);
  const segmentSize = 1 / (blurLayers + 1);

  return (
    <div className={`relative ${className ?? ""}`}>
      {Array.from({ length: layers }).map((_, index) => {
        const angle = GRADIENT_ANGLES[direction];
        const gradientStops = [
          index * segmentSize,
          (index + 1) * segmentSize,
          (index + 2) * segmentSize,
          (index + 3) * segmentSize,
        ].map(
          (pos, posIndex) =>
            `rgba(255, 255, 255, ${posIndex === 1 || posIndex === 2 ? 1 : 0}) ${pos * 100}%`
        );

        const gradient = `linear-gradient(${angle}deg, ${gradientStops.join(
          ", "
        )})`;

        return (
          <div
            key={index}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              maskImage: gradient,
              WebkitMaskImage: gradient,
              backdropFilter: `blur(${index * blurIntensity}px)`,
              WebkitBackdropFilter: `blur(${index * blurIntensity}px)`,
            }}
          />
        );
      })}
    </div>
  );
}
