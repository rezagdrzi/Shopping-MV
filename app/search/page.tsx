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

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.type, p.description, p.tagline].some((f) => f.includes(q))
    );
  }, [query]);

  return (
    <section className="mx-auto max-w-[1440px] px-5 lg:px-12 py-12 lg:py-16">
      <Reveal>
        <span className="text-[0.72rem] text-brown">جست‌وجو</span>
        <h1 className="mt-3 text-[1.6rem] md:text-[2.1rem] font-bold">دنبال چه چیزی هستید؟</h1>

        <div className="mt-8 flex items-center gap-3 max-w-xl border-b border-charcoal/40 pb-3 focus-within:border-brown transition-colors">
          <IconSearch size={19} className="text-muted shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام محصول، دسته یا توضیح…"
            aria-label="جست‌وجوی محصولات"
            className="flex-1 bg-transparent outline-none text-[0.95rem] placeholder:text-muted"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="پاک کردن جست‌وجو"
              className="p-1 text-muted hover:text-brown"
            >
              <IconClose size={16} />
            </button>
          )}
        </div>

        <p className="mt-4 text-[0.8rem] text-muted">
          {fa(results.length)} محصول یافت شد
        </p>
      </Reveal>

      <div className="mt-10">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-line bg-cream">
            <p className="text-[0.95rem] text-ink">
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
