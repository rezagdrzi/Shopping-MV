"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { toman } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/products";
import { IconArrowEnd, IconHeart } from "./Icons";

/* Minimal editorial product card.
   Hover: image crossfades to the second angle, a whisper-dark veil
   lifts, and a frosted "view details" bar rises from the bottom edge.
   All commerce logic (wishlist toggle, link) unchanged. */
export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { toggleWishlist, inWishlist, ready } = useStore();
  const alt = product.images[1];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link
        href={`/product/${product.slug}`}
        className="block"
        aria-label={product.name}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-sand img-veil">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 400px"
            className="object-cover img-lux"
          />
          {alt && (
            <Image
              src={alt}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 400px"
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}

          {/* new-season badge */}
          {product.isNew && (
            <span className="absolute top-3.5 start-3.5 z-10 bg-ivory/85 backdrop-blur-sm border border-brown/35 text-brown px-3 py-1 text-[0.66rem] leading-5 rounded-full">
              جدید
            </span>
          )}

          {/* hover CTA bar — frosted, rises from the bottom edge */}
          <span className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2 bg-ivory/85 backdrop-blur-md text-charcoal text-[0.78rem] py-3 translate-y-[135%] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
            مشاهده جزئیات
            <IconArrowEnd size={14} />
          </span>
        </div>

        <div className="pt-4 pb-1 text-center">
          <h3 className="text-[0.9rem] font-medium text-charcoal leading-7">
            {product.name}
          </h3>
          <p className="mt-1 text-[0.82rem] text-brown">{toman(product.price)}</p>
        </div>
      </Link>

      <motion.button
        onClick={() => toggleWishlist(product.slug)}
        aria-label={
          ready && inWishlist(product.slug)
            ? "حذف از علاقه‌مندی‌ها"
            : "افزودن به علاقه‌مندی‌ها"
        }
        aria-pressed={ready ? inWishlist(product.slug) : undefined}
        whileTap={{ scale: 0.88 }}
        className="absolute top-3 end-3 z-10 p-2 bg-ivory/85 backdrop-blur-sm border border-line/80 text-charcoal hover:text-brown transition-colors duration-300 rounded-full"
      >
        <IconHeart size={17} filled={ready ? inWishlist(product.slug) : false} />
      </motion.button>
    </motion.article>
  );
}
