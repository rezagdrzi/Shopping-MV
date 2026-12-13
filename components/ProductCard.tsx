import Link from "next/link";
import { toman } from "@/lib/format";
import type { Product } from "@/lib/products";
import { IconArrowEnd } from "./Icons";
import { hasPhoto, Photo, PhotoMark } from "./Photo";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product, priority = false, sizes = "(max-width: 48rem) 46vw, (max-width: 64rem) 30vw, 340px" }: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  const primary = product.images.find(hasPhoto);
  const alternate = product.images.find((src) => src !== primary && hasPhoto(src));

  return (
    <article className="product-card group" style={{ "--product-tone": product.colors[0]?.hex } as React.CSSProperties}>
      <Link href={`/product/${product.slug}`} className="product-card-link" aria-label={product.name}>
        <div className="mv-photo product-card-photo">
          {!primary && <PhotoMark />}
          <Photo src={primary} alt="" fill loading={priority ? "eager" : "lazy"} sizes={sizes} className="object-cover img-lux" />
          <Photo src={alternate} alt="" fill sizes={sizes} className="object-cover product-card-alt" />
          {product.isNew && <span className="product-card-label">جدید</span>}
        </div>
        <div className="product-card-caption">
          <div><p>{product.type}</p><h3>{product.name}</h3><p className="product-card-price">{toman(product.price)}</p></div>
          <span className="product-card-arrow"><IconArrowEnd size={17} /></span>
        </div>
      </Link>
      <WishlistButton slug={product.slug} name={product.name} className="product-card-save" />
    </article>
  );
}
