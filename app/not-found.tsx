import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mv-shell py-24 lg:py-32 text-center">
      <span className="mv-index text-brown" dir="ltr">404 / MAISON VÉRA</span>
      <h1 className="mv-page-title mt-4">
        این صفحه در آتلیه پیدا نشد
      </h1>
      <p className="mt-4 text-[0.9rem] text-ink leading-8 max-w-[46ch] mx-auto">
        ممکن است نشانی را اشتباه وارد کرده باشید یا این قطعه از کالکشن حذف شده باشد.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 bg-charcoal text-ivory px-9 py-3.5 text-[0.86rem] hover:bg-espresso transition-colors"
      >
        بازگشت به خانه
      </Link>
    </section>
  );
}
