"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  COLOR_FILTERS,
  PRICE_RANGES,
  SIZE_GROUPS,
  SORT_OPTIONS,
  sortProducts,
  type Gender,
  type Product,
  type SortKey,
} from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { IconChevronDown, IconClose } from "./Icons";
import { fa } from "@/lib/format";

/* ─── Shared listing view: filters + sorting + responsive grid ─── */

export interface ListingConfig {
  base: Product[];
  gender?: Gender; // when set → size group of that gender
  types: string[]; // category chips
  showGenderFilter?: boolean;
}

export function ListingView({ base, gender, types, showGenderFilter = false }: ListingConfig) {
  const [type, setType] = useState<string>("all");
  const [size, setSize] = useState<string>("all");
  const [color, setColor] = useState<string>("all");
  const [price, setPrice] = useState<string>("all");
  const [genderFilter, setGenderFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("new");
  const [mobileOpen, setMobileOpen] = useState(false);

  const sizeGroup =
    genderFilter !== "all" ? SIZE_GROUPS[genderFilter as Gender] : gender ? SIZE_GROUPS[gender] : [...SIZE_GROUPS.women, ...SIZE_GROUPS.men];

  const filtered = useMemo(() => {
    let list = [...base];
    if (type !== "all") list = list.filter((p) => p.type === type);
    if (size !== "all") list = list.filter((p) => p.sizes.includes(size));
    if (color !== "all") list = list.filter((p) => p.colors.some((c) => c.name === color));
    const range = PRICE_RANGES.find((r) => r.key === price);
    if (range && range.key !== "all") {
      list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }
    if (genderFilter !== "all") list = list.filter((p) => p.gender === genderFilter);
    return sortProducts(list, sort);
  }, [base, type, size, color, price, genderFilter, sort]);

  const activeCount =
    Number(type !== "all") +
    Number(size !== "all") +
    Number(color !== "all") +
    Number(price !== "all") +
    Number(genderFilter !== "all");

  const reset = () => {
    setType("all");
    setSize("all");
    setColor("all");
    setPrice("all");
    setGenderFilter("all");
  };

  const filterPanel = (
    <div className="space-y-7">
      {/* category */}
      <FilterGroup title="دسته‌بندی">
        <div className="flex flex-wrap gap-2">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            همه
          </Chip>
          {types.map((t) => (
            <Chip key={t} active={type === t} onClick={() => setType(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      {/* size */}
      <FilterGroup title="سایز">
        <div className="flex flex-wrap gap-2">
          <Chip active={size === "all"} onClick={() => setSize("all")}>
            همه
          </Chip>
          {sizeGroup.map((s) => (
            <Chip key={s} active={size === s} onClick={() => setSize(s)}>
              {s}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      {/* color */}
      <FilterGroup title="رنگ">
        <div className="flex flex-wrap gap-x-4 gap-y-2.5">
          <Swatch
            active={color === "all"}
            onClick={() => setColor("all")}
            hex={undefined}
            label="همه"
          />
          {COLOR_FILTERS.map((c) => (
            <Swatch
              key={c.name}
              active={color === c.name}
              onClick={() => setColor(c.name)}
              hex={c.hex}
              label={c.name}
            />
          ))}
        </div>
      </FilterGroup>

      {/* price */}
      <FilterGroup title="محدوده قیمت">
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((r) => (
            <Chip key={r.key} active={price === r.key} onClick={() => setPrice(r.key)}>
              {r.label}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      {showGenderFilter && (
        <FilterGroup title="خط تولید">
          <div className="flex flex-wrap gap-2">
            <Chip active={genderFilter === "all"} onClick={() => setGenderFilter("all")}>
              همه
            </Chip>
            <Chip active={genderFilter === "women"} onClick={() => setGenderFilter("women")}>
              زنانه
            </Chip>
            <Chip active={genderFilter === "men"} onClick={() => setGenderFilter("men")}>
              مردانه
            </Chip>
          </div>
        </FilterGroup>
      )}

      {activeCount > 0 && (
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-[0.8rem] text-brown hover:text-charcoal transition-colors"
        >
          <IconClose size={14} />
          حذف همه فیلترها
        </button>
      )}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[240px_1fr] gap-10">
      {/* sidebar (desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">{filterPanel}</div>
      </aside>

      <div>
        {/* toolbar */}
        <div className="flex items-center justify-between mb-7 pb-4 hairline-b">
          <p className="text-[0.82rem] text-muted">
            {fa(filtered.length)} محصول
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-[0.82rem] text-charcoal border border-line rounded-full px-4 py-2 hover:border-charcoal/50 transition-colors"
            >
              فیلترها {activeCount > 0 && `(${fa(activeCount)})`}
            </button>
            <label className="flex items-center gap-2 text-[0.82rem] text-muted">
              <span className="hidden sm:inline">مرتب‌سازی:</span>
              <span className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="appearance-none bg-transparent text-charcoal ps-3.5 pe-8 py-2 rounded-full border border-line focus:outline-none focus:border-brown/60 cursor-pointer transition-colors"
                  aria-label="مرتب‌سازی محصولات"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <IconChevronDown
                  size={13}
                  className="absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted"
                />
              </span>
            </label>
          </div>
        </div>

        {/* grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-ink text-[0.95rem]">محصولی با این فیلترها یافت نشد.</p>
            <button
              onClick={reset}
              className="mt-4 text-[0.85rem] text-brown link-lux"
            >
              حذف فیلترها
            </button>
          </div>
        )}
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-espresso/45 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 start-0 z-50 w-[310px] bg-ivory p-6 overflow-y-auto lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              aria-label="فیلترها"
            >
              <div className="flex items-center justify-between mb-7">
                <h2 className="text-[0.95rem] font-semibold">فیلترها</h2>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="بستن فیلترها"
                  className="p-1.5 hover:text-brown"
                >
                  <IconClose size={20} />
                </button>
              </div>
              {filterPanel}
              <button
                onClick={() => setMobileOpen(false)}
                className="mt-9 w-full bg-charcoal text-ivory py-3.5 text-[0.85rem] btn-fill"
              >
                نمایش {fa(filtered.length)} محصول
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[0.8rem] font-semibold text-charcoal mb-3.5">{title}</h3>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-4 py-1.5 text-[0.78rem] rounded-full border transition-all duration-300 ${
        active
          ? "bg-charcoal text-ivory border-charcoal"
          : "bg-transparent text-ink border-line hover:border-charcoal/50 hover:text-charcoal"
      }`}
    >
      {children}
    </button>
  );
}

function Swatch({
  active,
  onClick,
  hex,
  label,
}: {
  active: boolean;
  onClick: () => void;
  hex?: string;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      title={label}
      className={`flex items-center gap-2 text-[0.78rem] transition-colors ${
        active ? "text-brown" : "text-ink hover:text-charcoal"
      }`}
    >
      <span
        className={`w-[18px] h-[18px] rounded-full border transition-all ${
          active ? "ring-1 ring-brown ring-offset-2 ring-offset-ivory border-brown" : "border-line"
        }`}
        style={hex ? { background: hex } : { background: "linear-gradient(135deg,#eee 50%,#444 50%)" }}
      />
      {label}
    </button>
  );
}
