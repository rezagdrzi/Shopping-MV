"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/lib/store";
import { Magnetic } from "./motion/Magnetic";
import { SlidingNumber } from "./motion/SlidingNumber";
import {
  IconBag,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from "./Icons";

const NAV = [
  { href: "/", label: "خانه" },
  { href: "/women", label: "زنانه" },
  { href: "/men", label: "مردانه" },
  { href: "/collections", label: "کالکشن‌ها" },
  { href: "/new-arrivals", label: "جدیدترین‌ها" },
];

/* icon actions — Magnetic (motion-primitives, MIT): each header icon
   leans toward the cursor within a tight 48px range; touch devices
   never fire mousemove so they stay inert; reduced-motion users get a
   static icon (guard inside the component) */
const ICON_MAGNETIC = {
  intensity: 0.45,
  range: 48,
  springOptions: { stiffness: 220, damping: 15, mass: 0.3 },
} as const;

/* sliding Persian counter — SlidingNumber (motion-primitives, MIT):
   the digits roll vertically on a spring when the count changes */
function CountBadge({ value }: { value: number }) {
  return (
    <span className="absolute -top-0.5 -end-0.5 min-w-[16px] h-4 px-0.5 rounded-full bg-brown text-ivory text-[0.6rem] leading-4 text-center">
      <SlidingNumber value={value} />
    </span>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-serif text-[1.35rem] md:text-[1.5rem] leading-none select-none fa-track-safe ${className}`}
      style={{ letterSpacing: "0.22em" }}
    >
      MAISON&nbsp;VÉRA
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock scroll while drawer is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* announcement bar */}
      <div className="bg-espresso text-ivory/85 text-[0.72rem] text-center py-2 px-4">
        ارسال رایگان برای سفارش‌های بالای ۲۰٬۰۰۰٬۰۰۰ تومان
      </div>

      <header
        className={`sticky top-0 z-40 glass transition-all duration-500 ${
          scrolled
            ? "shadow-[0_1px_0_0_var(--color-line)]"
            : "shadow-[0_1px_0_0_transparent]"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
          <div
            className={`grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-500 ${
              scrolled ? "h-[60px] md:h-[68px]" : "h-[68px] md:h-[78px]"
            }`}
          >
            {/* start: mobile menu / desktop nav */}
            <div className="flex items-center gap-6">
              <button
                className="lg:hidden p-1.5 -ms-1.5"
                onClick={() => setOpen(true)}
                aria-label="باز کردن منو"
              >
                <IconMenu size={22} />
              </button>
              <nav className="hidden lg:flex items-center gap-8" aria-label="ناوبری اصلی">
                {NAV.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`text-[0.84rem] leading-none transition-colors duration-300 link-lux ${
                        active
                          ? "text-brown after:scale-x-100"
                          : "text-charcoal hover:text-brown"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* center: wordmark */}
            <Link href="/" aria-label="ماژن ورا — صفحه اصلی" className="px-3">
              <Wordmark className="text-charcoal" />
            </Link>

            {/* end: actions */}
            <div className="flex items-center justify-end gap-1.5 md:gap-3">
              <Magnetic {...ICON_MAGNETIC}>
                <Link
                  href="/search"
                  aria-label="جست‌وجو"
                  className="inline-flex items-center p-2 hover:text-brown transition-colors"
                >
                  <IconSearch size={20} />
                </Link>
              </Magnetic>
              <Magnetic {...ICON_MAGNETIC}>
                <Link
                  href="/wishlist"
                  aria-label="علاقه‌مندی‌ها"
                  className="relative inline-flex items-center p-2 hover:text-brown transition-colors hidden sm:block"
                >
                  <IconHeart size={20} />
                  {ready && wishlist.length > 0 && <CountBadge value={wishlist.length} />}
                </Link>
              </Magnetic>
              <Magnetic {...ICON_MAGNETIC}>
                <button
                  aria-label="حساب کاربری"
                  className="inline-flex items-center p-2 hover:text-brown transition-colors hidden sm:block"
                  title="ورود / ثبت‌نام — در نسخه نمایشی فعال نیست"
                >
                  <IconUser size={20} />
                </button>
              </Magnetic>
              <Magnetic {...ICON_MAGNETIC}>
                <Link
                  href="/cart"
                  aria-label="سبد خرید"
                  className="relative inline-flex items-center p-2 hover:text-brown transition-colors"
                >
                  <IconBag size={20} />
                  {ready && cartCount > 0 && <CountBadge value={cartCount} />}
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-espresso/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 start-0 z-50 w-[300px] bg-ivory flex flex-col"
              initial={{ x: "100%" }} /* start side in RTL = right edge */
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              aria-label="منوی ناوبری"
            >
              <div className="flex items-center justify-between p-5 hairline-b">
                <Wordmark className="text-charcoal text-[1.15rem]" />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="بستن منو"
                  className="p-1.5 hover:text-brown"
                >
                  <IconClose size={22} />
                </button>
              </div>
              <nav className="flex flex-col p-5 gap-1" aria-label="ناوبری موبایل">
                {NAV.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-3 px-2 text-[0.95rem] transition-colors ${
                        active ? "text-brown" : "hover:text-brown"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/wishlist"
                  className="py-3 px-2 text-[0.95rem] hover:text-brown transition-colors sm:hidden"
                >
                  علاقه‌مندی‌ها
                </Link>
              </nav>
              <div className="mt-auto p-5 text-[0.78rem] text-muted hairline-t">
                ماژن ورا — خانه مد معاصر
                <br />
                <span className="font-serif fa-track-safe text-ink">MAISON VÉRA</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
