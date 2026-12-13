"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { IconSearch, IconClose } from "@/components/Icons";
import { fa } from "@/lib/format";
import { Reveal } from "@/components/Reveal";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.type, p.description, p.tagline].some((f) => f.includes(q))
    );
  }, [query]);

  return (
    <section className="mv-shell py-8 lg:py-14">
      <Reveal className="mv-page-head">
        <p className="mv-kicker">جست‌وجو</p>
        <h1 className="mv-page-title">دنبال چه چیزی هستید؟</h1>

        <div role="search" className="mt-6 flex items-center gap-3 max-w-xl border-b border-charcoal/40 focus-within:border-brown transition-colors">
          <IconSearch size={19} className="text-muted shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام محصول، دسته یا توضیح…"
            aria-label="جست‌وجوی محصولات"
            className="min-w-0 min-h-12 flex-1 bg-transparent text-base placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={clear}
              aria-label="پاک کردن جست‌وجو"
              className="mv-icon text-muted"
            >
              <IconClose size={16} />
            </button>
          )}
        </div>

        <p className="mt-4 text-sm text-muted" role="status">
          {fa(results.length)} محصول یافت شد
        </p>
      </Reveal>

      <div className="mt-10">
        {results.length > 0 ? (
          <div className="mv-shop-grid mv-shop-grid--wide">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-line bg-cream">
            <p className="text-[0.95rem] text-ink [overflow-wrap:anywhere]">
              چیزی برای «{query}» پیدا نشد.
            </p>
            <p className="mt-3 text-[0.82rem] text-muted">
              عبارت کوتاه‌تری را امتحان کنید — مثلاً «پالتو» یا «پیراهن».
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
