import type { Metadata } from "next";
import { ListingPage, productsForListing } from "@/components/ListingPage";
import { ListingView } from "@/components/ListingView";

export const metadata: Metadata = {
  title: "جدیدترین‌ها",
  description: "تازه‌ترین قطعات کالکشن زمستان ۱۴۰۴ ماژن ورا.",
};

export default function NewArrivalsPage() {
  const { base, types, showGenderFilter } = productsForListing("new");
  return (
    <ListingPage
      kicker="تازه رسیده‌ها"
      title="جدیدترین‌ها"
      description="هر قطعه در این صفحه، تازه‌ترین امضای آتلیه ماژن ورا برای زمستان ۱۴۰۴ است."
    >
      <ListingView base={base} types={types} showGenderFilter={showGenderFilter} />
    </ListingPage>
  );
}
