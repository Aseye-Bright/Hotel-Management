// hm:pay-v1
import type { Metadata } from "next";
import { Suspense } from "react";
import InvoicesView from "@/features/billing/views/InvoicesView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Billing", robots: { index: false } };

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading billing" />}>
      <InvoicesView searchParams={searchParams} />
    </Suspense>
  );
}
