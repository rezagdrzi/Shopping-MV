import type { Metadata } from "next";
import { ListingPage, productsForListing } from "@/components/ListingPage";
import { ListingView } from "@/components/ListingView";

export const metadata: Metadata = {
  title: "کالکشن مردانه",
  description: "پالتوهای بلند، ست‌های تک‌رنگ و بافت‌های عمیق در خط مردانه ماژن ورا.",
};

export default function MenPage() {
  const { base, types, showGenderFilter } = productsForListing("men");
  return (
    <ListingPage
      kicker="کالکشن مردانه"
      title="مردانه"
      description="لحنی خاکستری و زغالی برای زمستان شهری؛ پالتوهای بلند با ریزش عمودی و ست‌هایی که با یک رنگ حرف می‌زنند."
      banner="/images/editorial/m-collection.jpg"
      bannerAlt="کالکشن مردانه ماژن ورا"
    >
      <ListingView base={base} gender="men" types={types} showGenderFilter={showGenderFilter} />
    </ListingPage>
  );
}
