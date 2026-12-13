"use client";

import { useState } from "react";
import { faDigits } from "@/lib/format";
import { Dialog } from "./Dialog";
import { Photo, PhotoMark } from "./Photo";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const caption = `نمای ${faDigits(active + 1)} از ${faDigits(images.length)}`;

  return (
    <figure className="min-w-0">
      <button type="button" className="group mv-photo mv-gallery-frame" aria-haspopup="dialog" aria-label={`بزرگ‌نمایی ${name}`} onClick={(event) => { event.currentTarget.focus(); setZoom(true); }}>
        <PhotoMark />
        <Photo src={images[active]} alt={`${name} — ${caption}`} fill loading="eager" sizes="(max-width: 64rem) 94vw, 52vw" className="object-cover img-lux" />
        <span>نمای بزرگ‌تر +</span>
      </button>
      <figcaption className="mv-caption"><span>{name}</span><span className="shrink-0" aria-live="polite">{caption}</span></figcaption>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" aria-label="نماهای محصول" role="group">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`نمایش تصویر ${faDigits(i + 1)}`} aria-pressed={active === i} className={`mv-photo w-14 md:w-[4.25rem] aspect-[4/5] border ${active === i ? "border-charcoal" : "border-line hover:border-brown"}`}>
              <PhotoMark label={faDigits(i + 1)} />
              <Photo src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <Dialog open={zoom} onClose={() => setZoom(false)} label={`نمای بزرگ‌تر — ${name}`} dark>
        {zoom && <div className="mv-photo mv-gallery-zoom"><PhotoMark /><Photo src={images[active]} alt={`${name} — ${caption}`} fill sizes="(max-width: 64rem) 90vw, 960px" className="object-contain" /></div>}
        <p className="mt-2 text-sm text-ivory/85">{caption}</p>
      </Dialog>
    </figure>
  );
}
