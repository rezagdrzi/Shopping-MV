import Link from "next/link";
import { IconArrowEnd } from "./Icons";
import { hasPhoto, Photo } from "./Photo";

const campaign = "/images/editorial/hero.jpg";

export function AuroraHero() {
  return (
    <section className="mv-shell campaign" aria-labelledby="campaign-title">
      <div className="campaign-copy">
        <div className="campaign-docket">
          <span className="mv-index" dir="ltr" lang="en">ÉDITION / 01</span>
          <span>کالکشن زمستان ۱۴۰۴</span>
        </div>
        <div className="campaign-intro">
          <p className="mv-kicker">خانه مد معاصر ماژن ورا</p>
          <h1 id="campaign-title">زمستانِ<br /><em>بی‌صدا.</em></h1>
          <p className="campaign-lede">پشم، لایه‌ها و خطوطی دقیق؛ روایتی از شن و زغال برای زن و مردِ امروز.</p>
          <div className="campaign-actions">
            <Link href="/collections/zemestan-1404" className="mv-button mv-button--ink">کشف کالکشن زمستان <IconArrowEnd size={17} /></Link>
          </div>
        </div>
        <nav className="campaign-entries" aria-label="کالکشن‌های زنانه و مردانه">
          <Link href="/women" className="mv-text-link">کالکشن زنانه <IconArrowEnd size={15} /></Link>
          <Link href="/men" className="mv-text-link">کالکشن مردانه <IconArrowEnd size={15} /></Link>
        </nav>
      </div>
      <figure className="campaign-figure">
        <div className={`campaign-frame${hasPhoto(campaign) ? "" : " campaign-frame--type"}`}>
          <div className="campaign-art" aria-hidden="true" dir="ltr" lang="en">
            <span>MAISON</span><em>Véra.</em>
            <small>WINTER STUDY &nbsp; / &nbsp; FIG. 01</small>
          </div>
          <Photo src={campaign} alt="کمپین زمستان ماژن ورا — پالتو پشمی اورال" fill preload sizes="(max-width: 47.99rem) 100vw, (max-width: 97.5rem) 56vw, 840px" className="object-cover" />
        </div>
        <figcaption className="mv-caption">
          <span>پالتو پشمی اورال — قطعه امضای فصل</span>
          <span className="mv-index" dir="ltr" lang="en">FIG. 01</span>
        </figcaption>
      </figure>
    </section>
  );
}
