import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-28 lg:py-36 text-center">
      <span className="font-serif text-[0.75rem] text-brown fa-track-safe" style={{ letterSpacing: "0.3em" }}>
        404
      </span>
      <h1 className="mt-4 text-[1.6rem] md:text-[2.1rem] font-bold">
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
