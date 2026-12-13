import Image, { type ImageProps } from "next/image";

const localImages = new Set<string>(JSON.parse(process.env.NEXT_PUBLIC_STOREFRONT_IMAGES ?? "[]"));

export function hasPhoto(src?: string): src is string {
  return Boolean(src && (!src.startsWith("/images/") || localImages.has(src)));
}

export function Photo({ src, alt, ...props }: Omit<ImageProps, "src"> & { src?: string }) {
  if (!hasPhoto(src)) return null;
  return <Image src={src} alt={alt} {...props} />;
}

export function PhotoMark({ label = "M / V" }: { label?: string }) {
  return <span className="photo-mark" dir="ltr" lang="en" aria-hidden="true">{label}</span>;
}
