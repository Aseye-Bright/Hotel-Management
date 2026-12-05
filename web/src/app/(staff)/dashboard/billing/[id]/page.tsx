// hm:pay-v1
import type { Metadata } from "next";
import { Suspense } from "react";
import InvoiceDetailView from "@/features/billing/views/InvoiceDetailView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Invoice", robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading invoice" />}>
      <InvoiceDetailView params={params} />
    </Suspense>
  );
}
