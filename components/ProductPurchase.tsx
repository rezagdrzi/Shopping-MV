"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toman, faDigits } from "@/lib/format";
import { useStore } from "@/lib/store";
import { COLLECTION_LABEL, type Product } from "@/lib/products";
import { ProductGallery } from "./ProductGallery";
import { FluidTabs } from "./motion/FluidTabs";
import {
  IconHeart,
  IconMinus,
  IconPlus,
  IconRuler,
  IconInfo,
  IconClose,
} from "./Icons";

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
  { size: "54", chest: "۱۰۳–۱۰۸", waist: "۹۱–۹۶", hip: "۱۰۷–۱۱۲", length: "۱۱۲" },
];

export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, inWishlist, ready } = useStore();
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const isWomen = product.gender === "women";
  const table = isWomen ? SIZE_TABLE : MEN_SIZE_TABLE;

  // open the size guide when arriving via #size-guide (footer link)
  useEffect(() => {
    if (window.location.hash === "#size-guide") setGuideOpen(true);
  }, []);

  const handleAdd = () => {
    if (!size) return;
    addToCart(product.slug, size, color, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div className="flex flex-col">
      {/* meta */}
      <p className="text-[0.75rem] text-brown">{product.tagline}</p>
      <h1 className="mt-2.5 text-[1.5rem] md:text-[1.9rem] font-bold leading-snug">
        {product.name}
      </h1>
      <p className="mt-3 text-[1.08rem] text-charcoal">{toman(product.price)}</p>

      <p className="mt-6 text-[0.88rem] leading-8 text-ink">{product.description}</p>

      {/* colors */}
      <div className="mt-8">
        <h2 className="text-[0.8rem] font-semibold mb-3">
          رنگ: <span className="font-normal text-ink">{color}</span>
        </h2>
        <div className="flex items-center gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setColor(c.name)}
              aria-label={c.name}
              aria-pressed={color === c.name}
              title={c.name}
              className={`w-9 h-9 rounded-full border transition-all duration-300 ${
                color === c.name
                  ? "ring-1 ring-brown ring-offset-2 ring-offset-ivory border-brown"
                  : "border-line hover:border-charcoal/40"
              }`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* size */}
      <div className="mt-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[0.8rem] font-semibold">
            سایز:{" "}
            <span className="font-normal text-ink">
              {size ? (/^\d+$/.test(size) ? faDigits(size) : size) : "انتخاب کنید"}
            </span>
          </h2>
          <button
            onClick={() => setGuideOpen(true)}
            className="flex items-center gap-1.5 text-[0.78rem] text-muted hover:text-brown transition-colors link-lux"
          >
            <IconRuler size={15} />
            راهنمای سایز
          </button>
        </div>
        {/* size — FluidTabs (Watermelon UI, MIT): the charcoal pill
            springs between sizes via layoutId; commerce state stays in
            this component exactly as before */}
        <FluidTabs
          items={product.sizes.map((s) => ({
            id: s,
            label: /^\d+$/.test(s) ? faDigits(s) : s,
          }))}
          value={size ?? ""}
          onChange={setSize}
          ariaLabel="انتخاب سایز"
        />
      </div>

      {/* quantity + actions */}
      <div className="mt-8 flex flex-wrap items-stretch gap-3">
        <div className="flex items-center border border-line">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="کاهش تعداد"
            className="p-3.5 disabled:opacity-30 hover:text-brown transition-colors"
          >
            <IconMinus size={15} />
          </button>
          <span className="w-10 text-center text-[0.9rem]" aria-live="polite">
            {faDigits(qty)}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(9, q + 1))}
            disabled={qty >= 9}
            aria-label="افزایش تعداد"
            className="p-3.5 disabled:opacity-30 hover:text-brown transition-colors"
          >
            <IconPlus size={15} />
          </button>
        </div>

        <motion.button
          onClick={handleAdd}
          disabled={!size}
          whileTap={size ? { scale: 0.985 } : undefined}
          className={`flex-1 min-w-[200px] px-8 py-3.5 text-[0.87rem] btn-fill transition-colors duration-300 ${
            size
              ? "bg-charcoal text-ivory hover:bg-espresso"
              : "bg-charcoal/25 text-ivory/80 cursor-not-allowed"
          }`}
        >
          {!size ? "لطفاً ابتدا سایز را انتخاب کنید" : "افزودن به سبد خرید"}
        </motion.button>

        <button
          onClick={() => toggleWishlist(product.slug)}
          aria-label={
            ready && inWishlist(product.slug)
              ? "حذف از علاقه‌مندی‌ها"
              : "افزودن به علاقه‌مندی‌ها"
          }
          className="p-3.5 border border-line hover:border-brown/60 hover:text-brown transition-colors"
        >
          <IconHeart size={19} filled={ready ? inWishlist(product.slug) : false} />
        </button>
      </div>

      {/* added feedback */}
      <AnimatePresence>
        {added && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-4 flex items-center justify-between gap-3 border border-brown/45 bg-brown/5 px-4 py-3 text-[0.83rem] text-brown"
            role="status"
          >
            <span>به سبد خرید اضافه شد.</span>
            <Link href="/cart" className="underline underline-offset-4">
              مشاهده سبد
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* info accordion */}
      <div className="mt-10 divide-y divide-line border-y border-line">
        <Accordion title="جزئیات محصول">
          <ul className="space-y-2.5">
            {product.details.map((d) => (
              <li key={d} className="flex gap-2.5 text-[0.84rem] text-ink leading-7">
                <span className="text-brown mt-[2px]">—</span>
                {d}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="نگهداری و مراقبت">
          <ul className="space-y-2.5">
            {product.care.map((c) => (
              <li key={c} className="flex gap-2.5 text-[0.84rem] text-ink leading-7">
                <span className="text-brown mt-[2px]">—</span>
                {c}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="ارسال و بازگشت">
          <div className="space-y-2.5 text-[0.84rem] text-ink leading-7">
            <p>ارسال به سراسر ایران با پیک ویژه — تهران در ۲۴ ساعت، سایر شهرها ۲ تا ۴ روز کاری.</p>
            <p>ارسال رایگان برای سفارش‌های بالای ۲۰٬۰۰۰٬۰۰۰ تومان.</p>
            <p>تا ۷ روز پس از تحویل، امکان بازگشت کالا با شرایط حفظ برچسب و بسته‌بندی وجود دارد.</p>
          </div>
        </Accordion>
      </div>

      {/* size guide dialog */}
      <AnimatePresence>
        {guideOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-espresso/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGuideOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="راهنمای سایز"
              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,560px)] bg-ivory p-6 md:p-8 max-h-[85vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[1.05rem] font-bold">راهنمای سایز</h3>
                <button
                  onClick={() => setGuideOpen(false)}
                  aria-label="بستن راهنما"
                  className="p-1.5 hover:text-brown"
                >
                  <IconClose size={20} />
                </button>
              </div>
              <p className="flex items-center gap-2 text-[0.78rem] text-muted mb-5">
                <IconInfo size={14} />
                اندازه‌ها بر حسب سانتی‌متر و برای تنِ استاندارد تنظیم شده‌اند.
              </p>
              <table className="w-full text-[0.8rem] text-center border border-line">
                <thead>
                  <tr className="bg-cream text-charcoal">
                    <th className="py-2.5 border-b border-line font-semibold">سایز</th>
                    <th className="py-2.5 border-b border-line font-semibold">دور سینه</th>
                    <th className="py-2.5 border-b border-line font-semibold">دور کمر</th>
                    <th className="py-2.5 border-b border-line font-semibold">دور باسن</th>
                    <th className="py-2.5 border-b border-line font-semibold">قد</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((r) => (
                    <tr key={r.size} className="text-ink">
                      <td className="py-2.5 border-b border-line">{/^\d+$/.test(r.size) ? faDigits(r.size) : r.size}</td>
                      <td className="py-2.5 border-b border-line">{r.chest}</td>
                      <td className="py-2.5 border-b border-line">{r.waist}</td>
                      <td className="py-2.5 border-b border-line">{r.hip}</td>
                      <td className="py-2.5 border-b border-line">{r.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Accordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-4 text-[0.86rem] font-semibold hover:text-brown transition-colors"
      >
        {title}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35 }}
          className="text-muted text-[0.7rem]"
        >
          ▾
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
