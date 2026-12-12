/* Formatting helpers — Persian numerals & تومان */

const faNum = new Intl.NumberFormat("fa-IR");

/** 24800000 → ۲۴٬۸۰۰٬۰۰۰ */
export function fa(n: number): string {
  return faNum.format(n);
}

/** 24800000 → ۲۴٬۸۰۰٬۰۰۰ تومان */
export function toman(n: number): string {
  return `${fa(n)} تومان`;
}

/** Persian digit version of a plain number (e.g. quantity) */
export function faDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
