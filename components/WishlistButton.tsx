"use client";

import { useStore } from "@/lib/store";
import { IconHeart } from "./Icons";

export function WishlistButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const { toggleWishlist, inWishlist, ready } = useStore();
  const saved = ready && inWishlist(slug);

  return (
    <button type="button" className={`mv-icon mv-save ${className}`} aria-label={`ذخیرهٔ ${name} در علاقه‌مندی‌ها`} aria-pressed={saved} disabled={!ready} onClick={() => toggleWishlist(slug)}>
      <IconHeart size={18} filled={saved} />
    </button>
  );
}
