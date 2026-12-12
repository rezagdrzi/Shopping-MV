"use client";

import Link from "next/link";
import { useState } from "react";
import { IconInstagram, IconSend } from "./Icons";

const SUPPORT_LINKS = [
  { label: "تماس با ما", href: "/#" },
  { label: "سوالات متداول", href: "/#" },
  { label: "پیگیری سفارش", href: "/#" },
  { label: "راهنمای سایز", href: "/product/palto-poshmi-oral#size-guide" },
];

const SHOP_LINKS = [
  { label: "راهنمای خرید", href: "/#" },
  { label: "ارسال و تحویل", href: "/#" },
  { label: "بازگشت کالا", href: "/#" },
  { label: "شرایط و مقررات", href: "/#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-12 pt-16 lg:pt-20 pb-8">
        {/* brand line */}
        <div className="pb-10 lg:pb-14 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span
              className="font-serif text-[1.7rem] md:text-[2.1rem] leading-none text-ivory fa-track-safe"
              style={{ letterSpacing: "0.24em" }}
            >
              MAISON&nbsp;VÉRA
            </span>
            <p className="mt-3 text-[0.78rem] text-ivory/50">
              خانه مد معاصر — زمستان ۱۴۰۴
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام"
              className="p-2.5 border border-white/15 text-ivory/70 hover:text-aurora-1 hover:border-aurora-1/50 transition-colors duration-300"
            >
              <IconInstagram size={18} />
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="تلگرام"
              className="p-2.5 border border-white/15 text-ivory/70 hover:text-aurora-1 hover:border-aurora-1/50 transition-colors duration-300"
            >
              <IconSend size={18} />
            </a>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr] pt-12 lg:pt-14">
          {/* brand */}
          <div>
            <h2 className="text-[0.8rem] font-semibold text-ivory/90 mb-5">
              ماژن ورا
            </h2>
            <p className="text-[0.85rem] leading-8 text-ivory/55 max-w-[34ch]">
              خانه مد معاصر برای زن و مرد. ما در ماژن ورا باور داریم که لوکس بودن
              در سادگی، دقتِ برش و صداقتِ پارچه معنا پیدا می‌کند؛ قطعاتی که
              فصل‌ها با شما می‌مانند.
            </p>
          </div>

          {/* support */}
          <nav aria-label="پشتیبانی مشتریان">
            <h2 className="text-[0.8rem] font-semibold text-ivory/90 mb-5">
              خدمات مشتریان
            </h2>
            <ul className="space-y-3.5">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.84rem] text-ivory/55 hover:text-aurora-1 transition-colors duration-300 link-lux"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* shopping */}
          <nav aria-label="اطلاعات خرید">
            <h2 className="text-[0.8rem] font-semibold text-ivory/90 mb-5">
              خرید و بازگشت
            </h2>
            <ul className="space-y-3.5">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.84rem] text-ivory/55 hover:text-aurora-1 transition-colors duration-300 link-lux"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* newsletter */}
          <div>
            <h2 className="text-[0.8rem] font-semibold text-ivory/90 mb-5">
              خبرنامه ماژن ورا
            </h2>
            <p className="text-[0.84rem] text-ivory/55 leading-7 mb-5">
              از کالکشن‌های تازه، رخدادهای خصوصی و داستان آتلیه باخبر شوید.
            </p>
            {subscribed ? (
              <p className="text-[0.85rem] text-aurora-1 border border-aurora-1/35 bg-aurora-1/5 px-4 py-3">
                عضویت شما ثبت شد. سپاس از همراهی‌تان.
              </p>
            ) : (
              <form
                className="flex items-center border-b border-white/25 focus-within:border-aurora-1 transition-colors duration-500"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setSubscribed(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="نشانی ایمیل"
                  aria-label="نشانی ایمیل برای خبرنامه"
                  className="flex-1 min-w-0 bg-transparent py-3 text-[0.84rem] outline-none placeholder:text-ivory/35"
                />
                <button
                  type="submit"
                  className="px-2 text-ivory/60 hover:text-aurora-1 transition-colors"
                  aria-label="عضویت در خبرنامه"
                >
                  <IconSend size={17} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[0.75rem] text-ivory/40">
          <p>© ۱۴۰۴ ماژن ورا — تمامی حقوق محفوظ است.</p>
          <p
            className="font-serif fa-track-safe text-ivory/55"
            style={{ letterSpacing: "0.2em" }}
          >
            MAISON&nbsp;VÉRA
          </p>
        </div>
      </div>
    </footer>
  );
}
