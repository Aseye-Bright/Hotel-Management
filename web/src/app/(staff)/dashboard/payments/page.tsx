// hm:pay-v1
import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentsView from "@/features/payment/views/PaymentsView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Payments", robots: { index: false } };

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading payments" />}>
      <PaymentsView searchParams={searchParams} />
    </Suspense>
  );
}
