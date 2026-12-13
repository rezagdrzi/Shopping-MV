"use client";

import { Photo, PhotoMark } from "@/components/Photo";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { toman, faDigits, fa } from "@/lib/format";
import { IconMinus, IconPlus, IconClose, IconInfo } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const FREE_SHIPPING_THRESHOLD = 20_000_000;

export default function CartPage() {
  const { cartDetailed, cartSubtotal, cartCount, setQty, removeLine, ready } = useStore();

  if (!ready) {
    return <div className="py-32" />;
  }

  if (cartDetailed.length === 0) {
    return (
      <section className="mv-shell py-20 lg:py-28 text-center">
        <p className="mv-kicker">سبد خرید</p>
        <h1 className="mv-page-title">سبد خرید شما خالی است</h1>
        <p className="mt-4 text-[0.9rem] text-ink leading-8 max-w-[48ch] mx-auto">
          هنوز چیزی انتخاب نکرده‌اید. کالکشن زمستان ماژن ورا را ببینید؛
          قطعاتی که فصل‌ها با شما می‌مانند.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/women" className="bg-charcoal text-ivory px-8 py-3.5 text-[0.86rem] hover:bg-espresso transition-colors">
            کالکشن زنانه
          </Link>
          <Link href="/men" className="border border-charcoal/40 px-8 py-3.5 text-[0.86rem] hover:border-charcoal transition-colors">
            کالکشن مردانه
          </Link>
        </div>
      </section>
    );
  }

  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 800_000;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <section className="mv-shell py-8 lg:py-14">
      <Reveal className="mv-page-head">
        <p className="mv-kicker">انتخاب‌های شما</p>
        <h1 className="mv-page-title">سبد خرید</h1>
        <p className="mt-2 text-[0.82rem] text-muted">
          {fa(cartCount)} قطعه در سبد شما
        </p>
      </Reveal>

      <div className="mt-10 grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">
        {/* lines */}
        <ul className="divide-y divide-line border-y border-line">
          {cartDetailed.map((line) => (
            <li key={`${line.slug}__${line.size}__${line.color}`} className="flex gap-4 md:gap-6 py-6">
              <Link
                href={`/product/${line.slug}`}
                aria-label={line.product.name}
                className="mv-photo w-[72px] min-[400px]:w-[104px] md:w-[130px] shrink-0 aspect-[4/5] self-start"
              >
                <PhotoMark />
                <Photo
                  src={line.product.images[0]}
                  alt={line.product.name}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/product/${line.slug}`}
                      className="text-[0.92rem] font-medium hover:text-brown transition-colors leading-7"
                    >
                      {line.product.name}
                    </Link>
                    <p className="mt-1 text-[0.78rem] text-muted">
                      سایز {faDigits(line.size)} · رنگ {line.color}
                    </p>
                  </div>
                  <button
                    onClick={() => removeLine(line.slug, line.size, line.color)}
                    aria-label={`حذف ${line.product.name} از سبد`}
                    className="p-1.5 text-muted hover:text-brown transition-colors"
                  >
                    <IconClose size={16} />
                  </button>
                </div>

                <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center border border-line">
                    <button
                      onClick={() => setQty(line.slug, line.size, line.color, line.qty - 1)}
                      aria-label="کاهش تعداد"
                      className="p-2.5 hover:text-brown transition-colors"
                    >
                      <IconMinus size={14} />
                    </button>
                    <span className="w-8 text-center text-[0.84rem]">{faDigits(line.qty)}</span>
                    <button
                      onClick={() => setQty(line.slug, line.size, line.color, line.qty + 1)}
                      disabled={line.qty >= 9}
                      aria-label="افزایش تعداد"
                      className="mv-icon"
                    >
                      <IconPlus size={14} />
                    </button>
                  </div>
                  <p className="text-[0.86rem] text-charcoal">
                    {toman(line.product.price * line.qty)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* summary */}
        <aside className="bg-cream border border-line/70 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="text-[1.05rem] font-bold">خلاصه سفارش</h2>

          <dl className="mt-6 space-y-3.5 text-[0.86rem]">
            <div className="flex justify-between">
              <dt className="text-ink">جمع اقلام</dt>
              <dd>{toman(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink">هزینه ارسال</dt>
              <dd>{shipping === 0 ? "رایگان" : toman(shipping)}</dd>
            </div>
            <div className="hairline-t pt-4 flex justify-between text-[0.92rem] font-semibold">
              <dt>مبلغ نهایی</dt>
              <dd>{toman(cartSubtotal + shipping)}</dd>
            </div>
          </dl>

          {remaining > 0 && (
            <p className="mt-4 text-[0.78rem] text-brown leading-6">
              با {toman(remaining)} خرید دیگر، ارسال سفارش شما رایگان می‌شود.
            </p>
          )}

          {/* free-shipping progress — same threshold logic, visual only */}
          <div className="mt-5">
            <div className="h-[3px] bg-line overflow-hidden">
              <div
                className="h-full bg-brown transition-all duration-700"
                style={{
                  width: `${Math.min(cartSubtotal / FREE_SHIPPING_THRESHOLD, 1) * 100}%`,
                }}
                role="progressbar"
                aria-label="پیشرفت ارسال رایگان"
                aria-valuenow={Math.round(Math.min(cartSubtotal / FREE_SHIPPING_THRESHOLD, 1) * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          <button
            className="mt-7 w-full bg-charcoal text-ivory py-4 text-[0.88rem] btn-fill transition-colors"
            onClick={() => document.getElementById("checkout-notice")?.scrollIntoView({ behavior: "smooth", block: "center" })}
          >
            ادامه و ثبت سفارش
          </button>

          <div
            id="checkout-notice"
            className="mt-5 border border-brown/40 bg-brown/5 p-4 text-[0.78rem] leading-7 text-ink"
          >
            <p className="flex items-center gap-2 font-semibold text-brown mb-1.5">
              <IconInfo size={15} />
              درباره پرداخت
            </p>
            این نسخه از فروشگاه، نمایشی و برای توسعه است؛ درگاه پرداخت واقعی متصل
            نیست و هیچ تراکنشی انجام نمی‌شود. برای فعال‌سازی پرداخت، اتصال به یکی از
            درگاه‌های ایرانی (مانند زرین‌پال یا آیدی‌پی) با اعتبارنامه اختصاصی فروشگاه
            لازم است.
          </div>
        </aside>
      </div>
    </section>
  );
}
