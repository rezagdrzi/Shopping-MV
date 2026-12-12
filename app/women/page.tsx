import type { Metadata } from "next";
import { ListingPage, productsForListing } from "@/components/ListingPage";
import { ListingView } from "@/components/ListingView";

export const metadata: Metadata = {
  title: "کالکشن زنانه",
  description: "پالتوهای پشمی، پیراهن‌های ساختارمند و امضای ماژن ورا در خط زنانه.",
};

export default function WomenPage() {
  const { base, types, showGenderFilter } = productsForListing("women");
  return (
    <ListingPage
      kicker="کالکشن زنانه"
      title="زنانه"
      description="قطعاتی برای حضورِ آرام و مطمئن؛ از پالتوی پشمی اورال تا پیراهن‌های ساختارمند. برش‌ها بر اساس فرم واقعی بدن در آتلیه تنظیم شده‌اند."
      banner="/images/editorial/w-collection.jpg"
      bannerAlt="کالکشن زنانه ماژن ورا"
    >
      <ListingView base={base} gender="women" types={types} showGenderFilter={showGenderFilter} />
    </ListingPage>
  );
}
