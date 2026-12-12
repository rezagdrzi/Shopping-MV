"use client";

import { motion, useMotionValue, useSpring,
  useTransform, useMotionTemplate } from "motion/react";

export default function CrystalGlassButton({
  children = "مشاهده کالکشن",
  onClick,
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 180, damping: 16 });
  const sy = useSpring(my, { stiffness: 180, damping: 16 });

  const x = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const y = useTransform(sy, [-0.5, 0.5], [-7, 7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  const spotlight = useMotionTemplate`
    radial-gradient(
      150px circle at ${px}px ${py}px,
      rgba(255,255,255,0.42),
      rgba(255,255,255,0.10) 45%,
      transparent 80%
    )
  `;

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    px.set(cx);
    py.set(cy);
    mx.set(cx / rect.width - 0.5);
    my.set(cy / rect.height - 0.5);
  }

  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.button
        type="button"
        onClick={onClick}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        whileTap={{ scale: 0.96 }}
        style={{
          x,
          y,
          rotateX,
          rotateY,
          backgroundImage: spotlight,
          transformStyle: "preserve-3d",
        }}
        className="
          group relative isolate overflow-hidden
          flex items-center justify-center gap-4
          rounded-full px-9 py-4
          border border-white/50
          bg-[#D9C5A5]/15
          text-[#FFF8EE]
          backdrop-blur-2xl
          shadow-[inset_0_1px_2px_rgba(255,255,255,.85),inset_0_-2px_4px_rgba(90,60,30,.25),0_12px_35px_rgba(0,0,0,.35)]
          transition-colors duration-500
          hover:bg-[#E8D5B8]/25
          hover:border-white/80
          focus-visible:outline focus-visible:outline-2
          focus-visible:outline-offset-4
        "
      >
        <span className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-br
          from-white/35 via-white/5 to-[#B99A70]/20
        " />

        <span className="
          pointer-events-none absolute inset-[1px]
          rounded-full border border-white/25
        " />

        <span className="
          pointer-events-none absolute -inset-y-full
          -left-1/2 w-1/3 rotate-[25deg]
          bg-gradient-to-r from-transparent
          via-white/55 to-transparent
          transition-transform duration-1000 ease-out
          group-hover:translate-x-[500%]
        " />

        <span className="
          pointer-events-none absolute bottom-0
          left-[15%] right-[15%] h-px
          bg-gradient-to-r from-transparent
          via-white/80 to-transparent
        " />

        <span className="relative z-10 text-sm tracking-wide">
          {children}
        </span>

        <motion.span
          className="relative z-10 text-lg"
          whileHover={{ x: -5 }}
        >
          ←
        </motion.span>
      </motion.button>
    </div>
  );
}
