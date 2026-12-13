"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { fa } from "@/lib/format";
import { collections } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Dialog } from "./Dialog";
import { IconArrowEnd, IconBag, IconChevronDown, IconHeart, IconMenu, IconSearch, IconUser } from "./Icons";

const NAV = [
  { href: "/women", label: "زنانه" },
  { href: "/men", label: "مردانه" },
  { href: "/new-arrivals", label: "جدیدترین‌ها" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, ready } = useStore();
  const [drawer, setDrawer] = useState(false);
  const [account, setAccount] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const disclosure = useRef<HTMLDivElement>(null);
  const disclosureTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDrawer(false);
    setAccount(false);
    setExpanded(false);
  }, [pathname]);

  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !disclosure.current?.contains(event.target)) setExpanded(false);
    };
    const viewport = window.matchMedia("(min-width: 64rem)");
    const resize = () => { if (!viewport.matches) setExpanded(false); };
    document.addEventListener("pointerdown", dismiss);
    viewport.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      viewport.removeEventListener("change", resize);
    };
  }, [expanded]);

  const current = (href: string) => pathname === href ? "page" as const : undefined;
  const bagLabel = ready && cartCount ? `سبد خرید، ${fa(cartCount)} قطعه` : "سبد خرید";
  const wishlistLabel = ready && wishlist.length ? `علاقه‌مندی‌ها، ${fa(wishlist.length)} قطعه` : "علاقه‌مندی‌ها";

  return (
    <>
      <a className="mv-skip" href="#main-content">پرش به محتوای اصلی</a>
      <div className="mv-announcement">ارسال رایگان برای سفارش‌های بالای ۲۰٬۰۰۰٬۰۰۰ تومان</div>
      <header className="mv-header">
        <div className="mv-shell mv-header-row">
          <button type="button" className="mv-icon mv-mobile-menu" aria-label="باز کردن منو" aria-haspopup="dialog" aria-controls="mobile-nav" aria-expanded={drawer} onClick={(event) => { event.currentTarget.focus(); setDrawer(true); }}><IconMenu size={22} /></button>
          <nav className="mv-desktop-nav" aria-label="ناوبری اصلی">
            {NAV.map(({ href, label }) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
            <div ref={disclosure} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
            }} onKeyDown={(event) => {
              if (expanded && event.key === "Escape") {
                setExpanded(false);
                disclosureTrigger.current?.focus();
              }
            }}>
              <button className={pathname.startsWith("/collections") ? "is-current" : undefined} ref={disclosureTrigger} type="button" aria-expanded={expanded} aria-controls="collections-panel" onClick={() => setExpanded(!expanded)}>
                کالکشن‌ها <IconChevronDown size={13} />
              </button>
              <div id="collections-panel" hidden={!expanded} className="mv-collection-panel">
                <div className="mv-shell mv-collection-menu">
                  <div>
                    <span className="mv-index" lang="en" dir="ltr">THE COLLECTIONS</span>
                    <Link href="/collections" aria-current={current("/collections")} onClick={() => setExpanded(false)} className="mv-text-link">همهٔ کالکشن‌ها <IconArrowEnd size={16} /></Link>
                  </div>
                  {collections.map(({ slug, name, description }, i) => <Link key={slug} href={`/collections/${slug}`} aria-current={current(`/collections/${slug}`)} onClick={() => setExpanded(false)} className="mv-collection-option">
                    <span className="mv-index" dir="ltr">0{i + 1} /</span>
                    <strong>{name}</strong><span>{description}</span>
                  </Link>)}
                </div>
              </div>
            </div>
          </nav>
          <Link href="/" aria-label="ماژن ورا — صفحه اصلی" aria-current={current("/")} className="mv-wordmark" dir="ltr" lang="en">MAISON VÉRA</Link>
          <div className="mv-header-actions">
            <Link href="/search" className="mv-icon" aria-label="جست‌وجو" aria-current={current("/search")}><IconSearch size={20} /></Link>
            <Link href="/wishlist" className="mv-icon mv-wide-action" aria-label={wishlistLabel} aria-current={current("/wishlist")}><IconHeart size={20} />{ready && wishlist.length > 0 && <span aria-hidden="true" className="mv-count">{fa(wishlist.length)}</span>}</Link>
            <button type="button" className="mv-icon mv-wide-action" aria-label="حساب کاربری" aria-haspopup="dialog" onClick={(event) => { event.currentTarget.focus(); setAccount(true); }}><IconUser size={20} /></button>
            <Link href="/cart" className="mv-icon" aria-label={bagLabel} aria-current={current("/cart")}><IconBag size={20} />{ready && cartCount > 0 && <span aria-hidden="true" className="mv-count">{fa(cartCount)}</span>}</Link>
          </div>
        </div>
      </header>
      <Dialog id="mobile-nav" open={drawer} onClose={() => setDrawer(false)} label="منوی فروشگاه" side mobileOnly>
        <nav className="mv-drawer-nav" aria-label="ناوبری موبایل">
          {[{ href: "/", label: "خانه" }, ...NAV, { href: "/collections", label: "کالکشن‌ها" }].map(({ href, label }, i) => (
            <Link href={href} key={href} aria-current={current(href)} onClick={() => setDrawer(false)}><span>{label}</span><span className="mv-index" dir="ltr">0{i + 1}</span></Link>
          ))}
        </nav>
        <div className="mv-drawer-utils">
          <Link href="/search" onClick={() => setDrawer(false)}><IconSearch size={18} /> جست‌وجو</Link>
          <Link href="/wishlist" onClick={() => setDrawer(false)}><IconHeart size={18} /> {wishlistLabel}</Link>
          <Link href="/cart" onClick={() => setDrawer(false)}><IconBag size={18} /> {bagLabel}</Link>
          <p><IconUser size={18} /> حساب کاربری در نسخهٔ نمایشی فعال نیست.</p>
        </div>
      </Dialog>
      <Dialog open={account} onClose={() => setAccount(false)} label="حساب کاربری">
        <p className="py-4 text-ink">ورود و ثبت‌نام در نسخهٔ نمایشی فعال نیست. سبد خرید و علاقه‌مندی‌ها روی همین دستگاه ذخیره می‌شوند.</p>
      </Dialog>
    </>
  );
}
