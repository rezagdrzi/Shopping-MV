"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { faDigits } from "@/lib/format";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogImage,
} from "@/components/motion/MorphingDialog";

/* Product gallery — large main frame + thumbnail rail (when >1 photo).

   LIGHTBOX UPGRADE — MorphingDialog (motion-primitives, MIT):
   the main frame is now a MorphingDialogTrigger carrying layoutId
   `dialog-${id}`; clicking it morphs the frame itself into a
   fullscreen lightbox (shared-element transition via MotionConfig),
   with the original's focus trap, Escape handling, outside-click
   close and body scroll lock preserved verbatim. The thumbnail
   switcher and its crossfade are untouched.
   Espresso-tinted backdrop + Persian labels = the only styling changes. */
export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <MorphingDialog transition={{ type: "spring", stiffness: 260, damping: 30 }}>
      <div className="flex flex-col-reverse sm:flex-row gap-4">
        {/* main image — trigger that morphs into the fullscreen lightbox */}
        <MorphingDialogTrigger
          className="relative flex-1 aspect-[3/4] overflow-hidden bg-sand group"
          style={{ borderRadius: 0 }}
          ariaLabel={`بزرگ‌نمایی ${name}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {/* hover zoom on a plain wrapper — the layoutId image
                  itself stays transform-free for a clean morph */}
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]">
                <MorphingDialogImage
                  src={images[active]}
                  alt={`${name} — نمای ${active + 1}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* affordance hint — frosted chip, same language as ProductCard */}
          <span className="absolute bottom-3 start-3 z-10 bg-ivory/85 backdrop-blur-md text-charcoal text-[0.7rem] px-3 py-1.5 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            نمای بزرگ‌تر
          </span>
        </MorphingDialogTrigger>

        {/* thumbs */}
        {images.length > 1 && (
          <div className="flex sm:flex-col gap-3">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`نمایش تصویر ${i + 1}`}
                aria-current={active === i}
                className={`relative w-16 sm:w-[74px] aspect-[3/4] overflow-hidden transition-opacity ${
                  active === i ? "opacity-100 ring-1 ring-charcoal" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* fullscreen lightbox — the trigger frame morphs into this box */}
      <MorphingDialogContainer>
        <MorphingDialogContent
          className="relative w-[min(94vw,1080px)] bg-espresso p-3 md:p-5"
          style={{ borderRadius: 6 }}
        >
          <MorphingDialogImage
            src={images[active]}
            alt={`${name} — نمای بزرگ‌نمایی`}
            className="max-h-[76vh] w-full object-contain"
          />
          <div className="mt-3.5 flex items-center justify-between text-[0.72rem] text-ivory/60">
            <span>{name}</span>
            <span>
              نمای {faDigits(active + 1)} از {faDigits(images.length)}
            </span>
          </div>
          <MorphingDialogClose className="top-3 right-3 p-2 rounded-full bg-espresso/70 border border-ivory/20 text-ivory/80 hover:text-ivory backdrop-blur-sm transition-colors" />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}
