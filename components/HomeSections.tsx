import Link from "next/link";
import { IconArrowEnd, IconFabric, IconNeedle, IconTruck } from "./Icons";
import { Photo, PhotoMark } from "./Photo";
import { Reveal } from "./Reveal";

const doors = [
  { href: "/women", label: "کالکشن زنانه", plate: "FEMME", image: "/images/editorial/w-collection.jpg" },
  { href: "/men", label: "کالکشن مردانه", plate: "HOMME", image: "/images/editorial/m-collection.jpg" },
];

export function CollectionDoors() {
  return (
    <section className="mv-shell mv-section" aria-labelledby="doors-title">
      <div className="mv-section-head">
        <div><p className="mv-kicker">دو دنیا، یک امضا</p><h2 id="doors-title" className="mv-title">خطوطِ زمستان</h2></div>
        <span className="mv-index" dir="ltr" lang="en">02 / THE COLLECTIONS</span>
      </div>
      <div className="collection-doors">
        {doors.map(({ href, label, plate, image }, i) => (
          <Reveal key={href} className="collection-door">
            <Link href={href} className="group block">
              <div className="mv-photo collection-door-photo">
                <PhotoMark label={plate} />
                <Photo src={image} alt="" fill sizes="(max-width: 40rem) 96vw, (max-width: 70rem) 49vw, 760px" className="object-cover img-lux" />
              </div>
              <div className="mv-caption"><h3>{label}</h3><span className="mv-index" dir="ltr">0{i + 1} <IconArrowEnd size={16} /></span></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const values = [
  { icon: IconNeedle, title: "دوخت آتلیه‌ای", text: "هر قطعه در آتلیهٔ ما برش و دوخت می‌شود." },
  { icon: IconFabric, title: "پارچه‌های ماندگار", text: "پشم طبیعی، کشمیر بازیافت‌شده و کرپ سنگین." },
  { icon: IconTruck, title: "ارسال ویژه", text: "تحویل در تهران با پیک ویژه؛ ارسال رایگان برای سفارش‌های بالای ۲۰ میلیون تومان." },
];

export function AtelierValues() {
  return (
    <section className="mv-shell atelier-values" aria-label="ارزش‌های ماژن ورا">
      {values.map(({ icon: Icon, title, text }) => (
        <div key={title}>
          <Icon size={23} />
          <div><h2>{title}</h2><p>{text}</p></div>
        </div>
      ))}
    </section>
  );
}

export function EditorialSection() {
  return (
    <section className="atelier-band" aria-labelledby="atelier-title">
      <Reveal className="mv-shell atelier-spread">
        <figure className="atelier-figure">
          <div className="mv-photo atelier-photo">
            <PhotoMark label="ATELIER" />
            <Photo src="/images/editorial/lookbook.jpg" alt="لب‌بوک زمستان ماژن ورا — پالتو بلند زغالی با شال بافت" fill sizes="(max-width: 48rem) 96vw, 56vw" className="object-cover" />
          </div>
          <figcaption className="mv-caption"><span>از دفتر آتلیه</span><span className="mv-index" dir="ltr" lang="en">PLATE / 04</span></figcaption>
        </figure>
        <div className="atelier-copy">
          <p className="mv-index" dir="ltr" lang="en">04 / NOTES FROM THE ATELIER</p>
          <h2 id="atelier-title" className="mv-title">هر پالتو، روایتی<br />از سکوت و دقت</h2>
          <p>ما لباس نمی‌دوزیم؛ لحن می‌سازیم. هر قطعه با دقت انتخاب، برش و دوخته می‌شود؛ بی‌صدا و ماندگار.</p>
          <Link href="/collections/zemestan-1404" className="mv-text-link">کاوش در لب‌بوک زمستان <IconArrowEnd size={16} /></Link>
        </div>
      </Reveal>
    </section>
  );
}
