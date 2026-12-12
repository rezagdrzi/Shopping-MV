/* ─────────────────────────────────────────────────────────────
   MAISON VÉRA — product catalog (sample data)
   Photography: supplied development sample assets
   ───────────────────────────────────────────────────────────── */

export type Gender = "women" | "men";

export interface ColorOption {
  name: string; // Persian color name
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  gender: Gender;
  type: string; // دسته‌بندی
  price: number; // تومان
  images: string[]; // first = primary, rest = hover/gallery alternates
  colors: ColorOption[];
  sizes: string[];
  collections: string[];
  isNew: boolean;
  featured?: boolean;
  tagline: string;
  description: string;
  details: string[];
  care: string[];
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  image: string;
}

/* ─── Collections ──────────────────────────────────────────── */

export const collections: Collection[] = [
  {
    slug: "zemestan-1404",
    name: "زمستان ۱۴۰۴",
    description:
      "روایتی از گرمای پنهان؛ پالتوهای بلند، بافت‌های عمیق و رنگ‌هایی برگرفته از شن، شتر و زغال. کالکشنی برای روزهایی که سادگی، لوکس‌ترین انتخاب است.",
    image: "/images/editorial/w-collection.jpg",
  },
  {
    slug: "atelier-noir",
    name: "آتلیه نوآر",
    description:
      "تک‌رنگ، دقیق و بی‌واسطه. مجموعه‌ای مشکی که در آن برش، پارچه و تناسب، خودشان حرف می‌زنند؛ از پیراهن ساختارمند تا ست‌های تک‌رنگ مردانه.",
    image: "/images/editorial/m-collection.jpg",
  },
];

/* ─── Products ─────────────────────────────────────────────── */

export const products: Product[] = [
  {
    slug: "palto-poshmi-oral",
    name: "پالتو پشمی اورال",
    gender: "women",
    type: "پالتو",
    price: 24_800_000,
    images: ["/images/products/w-fur-coat.jpg", "/images/products/palto-poshmi-oral-b.jpg"],
    colors: [
      { name: "شنی روشن", hex: "#d8c9b2" },
      { name: "کرم", hex: "#efe6d6" },
      { name: "قهوه‌ای دودی", hex: "#6f5b48" },
    ],
    sizes: ["S", "M", "L", "XL"],
    collections: ["zemestan-1404"],
    isNew: true,
    featured: true,
    tagline: "قطعه امضای کالکشن زمستان",
    description:
      "پالتوی اورال با بافت پشمی درشت و یقه‌فرنگ پهن، در تُن‌های شنی و کرم. حجم اریب آستین و خط ریزش نرم پارچه، سیلوئتی آزاد و مدرن ساخته‌اند؛ انتخابی که در کنار سادگی، حضوری قدرتمند دارد.",
    details: [
      "ترکیب: ۶۲٪ پشم طبیعی، ۳۸٪ پلی‌استر بازیافت‌شده",
      "آستر ساتن بسته با نخ ابریشمی",
      "یقه‌فرنگ پهن و جیب‌های پنهان در خط ساسون",
      "قد مدل: ۱۰۶ سانتی‌متر برای سایز میانی",
    ],
    care: [
      "شست‌وشو فقط با خشک‌شویی",
      "دور از تابش مستقیم آفتاب خشک شود",
      "نگهداری روی چوب‌لباسی پهن",
    ],
  },
  {
    slug: "pirahan-midi-dripdar",
    name: "پیراهن میدی دریپ‌دار",
    gender: "women",
    type: "پیراهن",
    price: 8_900_000,
    images: ["/images/products/w-dress-drape.jpg", "/images/products/pirahan-midi-dripdar-b.jpg"],
    colors: [{ name: "مشکی", hex: "#16161a" }],
    sizes: ["S", "M", "L"],
    collections: ["atelier-noir", "zemestan-1404"],
    isNew: true,
    featured: true,
    tagline: "حرکت پارچه، در سکوت",
    description:
      "پیراهن میدی با کرپ سنگین و چین‌های دریپ‌شده در امتداد کمر که حرکتی نرم و موج‌دار به قامت می‌دهد. یقه گرد، آستین کوتاه و زیپ پنهان پشتی؛ از شام تا قرارهای روزانه، بی‌وقفه.",
    details: [
      "ترکیب: ۱۰۰٪ ویسکوز کرپ سنگین",
      "زیپ پنهان در پشت، ساسون پنهان در کمر",
      "چین‌دستی دستی در پهلو",
      "قد مدل: ۱۲۸ سانتی‌متر برای سایز میانی",
    ],
    care: [
      "شست‌وشوی ملایم با آب سرد",
      "اتوی کم‌حرارت از روِ پارچه",
      "خشک شدن در حالت آویزان",
    ],
  },
  {
    slug: "pirahan-kootah-sakhtarmand",
    name: "پیراهن کوتاه ساختارمند",
    gender: "women",
    type: "پیراهن",
    price: 7_400_000,
    images: ["/images/products/w-dress-mini.jpg", "/images/products/pirahan-kootah-sakhtarmand-b.jpg"],
    colors: [{ name: "مشکی", hex: "#16161a" }],
    sizes: ["S", "M", "L"],
    collections: ["atelier-noir"],
    isNew: false,
    tagline: "برش دقیق، بدون حاشیه",
    description:
      "پیراهن کوتاه با پارچه پشم‌مانند ضخیم و آستین‌های ساختارمند دوتکه. درز مرکزی جلو و خط کمر جمع‌شده، فرمی معماری‌وار می‌سازد؛ قطعه‌ای بی‌طرف برای هر ساعت از روز.",
    details: [
      "ترکیب: ۵۵٪ پشم، ۴۵٪ پلی‌استر",
      "آستین کاپ‌مانسو ساختارمند",
      "درز مرکزی تقویت‌شده جلو",
      "قد مدل: ۹۲ سانتی‌متر برای سایز میانی",
    ],
    care: ["شست‌وشو فقط با خشک‌شویی", "اتوی بخار کم‌حرارت", "نگهداری تا شده در کمد"],
  },
  {
    slug: "palto-bozorg-zeghali-shal",
    name: "پالتو بلند زغالی با شال",
    gender: "men",
    type: "پالتو",
    price: 19_500_000,
    images: ["/images/products/m-coat-scarf.jpg", "/images/products/palto-bozorg-zeghali-shal-b.jpg"],
    colors: [
      { name: "زغالی", hex: "#3a3a3c" },
      { name: "نوک مدادی", hex: "#55565a" },
    ],
    sizes: ["48", "50", "52", "54"],
    collections: ["zemestan-1404"],
    isNew: true,
    featured: true,
    tagline: "لحن آرامِ پشم خاکستری",
    description:
      "پالتوی بلند با بافت زغالی و ریزش عمودی؛ همراه شال گردن بافت درشت در تُن کرم که کنتراست گرمی به ست می‌دهد. فرم آزاد اما منظم، برای سردترین روزهای شهری.",
    details: [
      "ترکیب: ۷۰٪ پشم، ۳۰٪ کشمیر بازیافت‌شده",
      "شال گردن جدا‌شدنی با بافت کابلی",
      "جیب‌های داخلی تقویت‌شده",
      "قد مدل: ۱۱۲ سانتی‌متر برای سایز ۵۰",
    ],
    care: ["شست‌وشو فقط با خشک‌شویی", "مسواک مخصوص پشم برای تمیز کردن روزانه", "دور از رطوبت نگهداری شود"],
  },
  {
    slug: "palto-daraz-kola-bafti",
    name: "پالتو بلند با کلاه بافتی",
    gender: "men",
    type: "پالتو",
    price: 17_800_000,
    images: ["/images/products/m-coat-beanie.jpg", "/images/products/palto-daraz-kola-bafti-b.jpg"],
    colors: [
      { name: "زغالی", hex: "#3a3a3c" },
      { name: "زیتونی تیره", hex: "#4a463c" },
    ],
    sizes: ["48", "50", "52", "54"],
    collections: ["zemestan-1404"],
    isNew: true,
    tagline: "خیابان، بوم نقاشی ماست",
    description:
      "پالتوی بلند با پارچه مات زغالی و خط شانه‌ی صاف؛ در ست با کلاه بافتی شرابی و شال راه‌راه، لحنی ادیتوریال به پوشش روزمره می‌بخشد. گشادی متعادل برای لایه‌پوشی راحت.",
    details: [
      "ترکیب: ۶۴٪ پشم، ۳۶٪ پلی‌آمید",
      "کلاه بافتی مرینو هدیه همراه ست",
      "شانه‌ی یک‌تکه (رگلان) با دوخت تقویتی",
      "قد مدل: ۱۰۸ سانتی‌متر برای سایز ۵۰",
    ],
    care: ["شست‌وشو فقط با خشک‌شویی", "کلاه بافتنی با دست و آب سرد شسته شود", "تا شده نگهداری شود"],
  },
  {
    slug: "set-takrang-siah",
    name: "ست تک‌رنگ مشکی",
    gender: "men",
    type: "ست",
    price: 12_600_000,
    images: ["/images/products/m-allblack.jpg", "/images/products/set-takrang-siah-b.jpg"],
    colors: [{ name: "مشکی", hex: "#16161a" }],
    sizes: ["48", "50", "52", "54"],
    collections: ["atelier-noir"],
    isNew: false,
    tagline: "یک رنگ، بی‌بدیل",
    description:
      "ست تک‌رنگ مشکی شامل تی‌شرت پنبه‌ای سنگین و شلوار راسته با کمربند فلزی ظریف. ترکیب مات و یکدست پارچه‌ها، استریت‌استایل مینیمال می‌سازد که هیچ‌وقت از رده خارج نمی‌شود.",
    details: [
      "تی‌شرت: ۱۰۰٪ پنبه ارگانیک ۲۴۰ گرم",
      "شلوار: ۹۸٪ پنبه، ۲٪ الاستان",
      "کمربند چرم طبیعی با سگک فلزی مات",
      "فیت راسته با کاری ساده",
    ],
    care: ["شست‌وشو با آب سرد و پودر مخصوص سیاه", "خشک‌کردن در سایه", "اتو از روِ پارچه"],
  },
];

/* ─── Helpers ──────────────────────────────────────────────── */

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function byGender(g: Gender): Product[] {
  return products.filter((p) => p.gender === g);
}

export function newArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function byCollection(slug: string): Product[] {
  return products.filter((p) => p.collections.includes(slug));
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function related(p: Product): Product[] {
  return products
    .filter((x) => x.slug !== p.slug && x.gender === p.gender)
    .slice(0, 3);
}

export const COLLECTION_LABEL: Record<string, string> = {
  "zemestan-1404": "زمستان ۱۴۰۴",
  "atelier-noir": "آتلیه نوآر",
};

export const GENDER_LABEL: Record<Gender, string> = {
  women: "زنانه",
  men: "مردانه",
};

/* Filter metadata */
export const SIZE_GROUPS: Record<Gender, string[]> = {
  women: ["S", "M", "L", "XL"],
  men: ["48", "50", "52", "54"],
};

export const COLOR_FILTERS: ColorOption[] = [
  { name: "مشکی", hex: "#16161a" },
  { name: "زغالی", hex: "#3a3a3c" },
  { name: "شنی روشن", hex: "#d8c9b2" },
  { name: "کرم", hex: "#efe6d6" },
  { name: "قهوه‌ای دودی", hex: "#6f5b48" },
  { name: "زیتونی تیره", hex: "#4a463c" },
  { name: "نوک مدادی", hex: "#55565a" },
];

export const PRICE_RANGES = [
  { key: "all", label: "همه", min: 0, max: Infinity },
  { key: "u10", label: "تا ۱۰ میلیون", min: 0, max: 10_000_000 },
  { key: "10-15", label: "۱۰ تا ۱۵ میلیون", min: 10_000_000, max: 15_000_000 },
  { key: "15-20", label: "۱۵ تا ۲۰ میلیون", min: 15_000_000, max: 20_000_000 },
  { key: "a20", label: "بالای ۲۰ میلیون", min: 20_000_000, max: Infinity },
];

export const SORT_OPTIONS = [
  { key: "new", label: "جدیدترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "alpha", label: "الفبا" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["key"];

export function sortProducts(list: Product[], key: SortKey): Product[] {
  const arr = [...list];
  switch (key) {
    case "cheap":
      return arr.sort((a, b) => a.price - b.price);
    case "expensive":
      return arr.sort((a, b) => b.price - a.price);
    case "alpha":
      return arr.sort((a, b) => a.name.localeCompare(b.name, "fa"));
    default:
      return arr.sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || b.price - a.price
      );
  }
}
