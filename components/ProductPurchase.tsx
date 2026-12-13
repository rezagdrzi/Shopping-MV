"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toman, faDigits } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/products";
import { Dialog } from "./Dialog";
import { WishlistButton } from "./WishlistButton";
import { IconChevronDown, IconMinus, IconPlus, IconRuler } from "./Icons";

const SIZE_TABLE = [
  { size: "S", chest: "۸۴–۸۸", waist: "۶۶–۷۰", hip: "۹۰–۹۴", length: "۸۸" },
  { size: "M", chest: "۸۸–۹۲", waist: "۷۰–۷۴", hip: "۹۴–۹۸", length: "۹۰" },
  { size: "L", chest: "۹۲–۹۷", waist: "۷۴–۸۰", hip: "۹۸–۱۰۴", length: "۹۲" },
  { size: "XL", chest: "۹۷–۱۰۳", waist: "۸۰–۸۶", hip: "۱۰۴–۱۱۰", length: "۹۴" },
];

const MEN_SIZE_TABLE = [
  { size: "48", chest: "۹۰–۹۴", waist: "۷۸–۸۲", hip: "۹۴–۹۸", length: "۱۰۶" },
  { size: "50", chest: "۹۴–۹۸", waist: "۸۲–۸۶", hip: "۹۸–۱۰۲", length: "۱۰۸" },
  { size: "52", chest: "۹۸–۱۰۳", waist: "۸۶–۹۱", hip: "۱۰۲–۱۰۷", length: "۱۱۰" },
  { size: "54", chest: "۱۰۳–۱۰۸", waist: "۹۱–۹۶", hip: "۱۰۴–۱۱۰", length: "۱۱۲" },
];

export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart, ready } = useStore();
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<number>(undefined);
  const trigger = useRef<HTMLButtonElement>(null);
  const table = product.gender === "women" ? SIZE_TABLE : MEN_SIZE_TABLE;

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash !== "#size-guide") return;
      trigger.current?.focus({ preventScroll: true });
      setGuideOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => { window.removeEventListener("hashchange", openFromHash); window.clearTimeout(timer.current); };
  }, []);

  const handleAdd = () => {
    if (!size || !ready) return;
    addToCart(product.slug, size, color, qty);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div className="min-w-0">
      <header className="mv-page-head">
        <p className="mv-kicker">{product.tagline}</p>
        <h1 className="mv-page-title">{product.name}</h1>
        <p className="mt-2 text-lg tabular-nums">{toman(product.price)}</p>
      </header>
      <p className="mt-4 text-ink max-w-[56ch]">{product.description}</p>
      <fieldset className="mt-7">
        <legend className="text-sm font-semibold mb-2">رنگ: <span className="font-normal text-ink">{color}</span></legend>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((option) => (
            <button type="button" key={option.name} className={`mv-icon border ${color === option.name ? "border-charcoal" : "border-line"}`} onClick={() => setColor(option.name)} aria-label={option.name} aria-pressed={color === option.name} title={option.name}>
              <span aria-hidden="true" className="size-6 rounded-full border border-line" style={{ background: option.hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap justify-between items-center gap-x-3">
        <h2 className="text-sm font-semibold" id="purchase-size">سایز: <span className="font-normal text-ink">{size ? faDigits(size) : "انتخاب کنید"}</span></h2>
        <button type="button" ref={trigger} id="size-guide" aria-haspopup="dialog" onClick={(event) => { event.currentTarget.focus(); setGuideOpen(true); }} className="mv-text-link"><IconRuler size={16} /> راهنمای سایز</button>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="purchase-size">
        {product.sizes.map((option) => (
          <button type="button" key={option} onClick={() => setSize(option)} aria-pressed={size === option} className={`min-h-11 min-w-11 px-2 border text-sm transition-colors ${size === option ? "bg-charcoal text-ivory border-charcoal" : "border-line hover:border-charcoal"}`}>{faDigits(option)}</button>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 flex-wrap">
        <div className="flex items-center border border-line">
          <button type="button" className="mv-icon" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="کاهش تعداد"><IconMinus size={16} /></button>
          <span aria-live="polite" className="w-7 text-center tabular-nums">{faDigits(qty)}</span>
          <button type="button" className="mv-icon" onClick={() => setQty((q) => Math.min(9, q + 1))} disabled={qty >= 9} aria-label="افزایش تعداد"><IconPlus size={16} /></button>
        </div>
        <WishlistButton slug={product.slug} name={product.name} />
        <button type="button" onClick={handleAdd} disabled={!size || !ready} className="mv-button mv-button--ink basis-full justify-center disabled:bg-cream disabled:border-line disabled:text-muted">{size ? "افزودن به سبد خرید" : "ابتدا سایز را انتخاب کنید"}</button>
      </div>
      <div role="status" className={added ? "mt-3 flex flex-wrap justify-between gap-2 border border-line bg-cream px-3 py-2 text-sm" : "sr-only"}>
        {added && <><span>به سبد خرید اضافه شد.</span><Link href="/cart" className="underline underline-offset-4">مشاهده سبد</Link></>}
      </div>
      <div className="mt-8 divide-y divide-line border-y border-line">
        <Accordion title="جزئیات محصول"><ul className="list-disc ps-5 space-y-2">{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></Accordion>
        <Accordion title="نگهداری و مراقبت"><ul className="list-disc ps-5 space-y-2">{product.care.map((detail) => <li key={detail}>{detail}</li>)}</ul></Accordion>
        <Accordion title="ارسال و بازگشت">
          <div className="space-y-2">
            <p>ارسال به سراسر ایران با پیک ویژه — تهران در ۲۴ ساعت، سایر شهرها ۲ تا ۴ روز کاری.</p>
            <p>ارسال رایگان برای سفارش‌های بالای ۲۰٬۰۰۰٬۰۰۰ تومان.</p>
            <p>تا ۷ روز پس از تحویل، امکان بازگشت کالا با شرایط حفظ برچسب و بسته‌بندی وجود دارد.</p>
          </div>
        </Accordion>
      </div>
      <Dialog open={guideOpen} onClose={() => setGuideOpen(false)} label="راهنمای سایز">
        <p className="text-sm text-ink mb-4">اندازه‌ها بر حسب سانتی‌متر و برای تنِ استاندارد تنظیم شده‌اند.</p>
        <table className="w-full text-xs sm:text-sm text-center border border-line">
          <thead><tr className="bg-cream">{["سایز", "دور سینه", "دور کمر", "دور باسن", "قد"].map((head) => <th key={head} scope="col" className="px-0.5 py-2.5">{head}</th>)}</tr></thead>
          <tbody>
            {table.map((row) => (
              <tr key={row.size} className="border-t border-line text-ink">
                <th scope="row" className="py-2.5">{faDigits(row.size)}</th>
                <td>{row.chest}</td><td>{row.waist}</td><td>{row.hip}</td><td>{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Dialog>
    </div>
  );
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group">
      <summary className="list-none flex items-center justify-between min-h-12 gap-3 text-sm font-semibold hover:text-brown">
        {title}<IconChevronDown size={16} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-4 text-sm text-ink">{children}</div>
    </details>
  );
}
