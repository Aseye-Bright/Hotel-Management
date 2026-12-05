// hm:pay-v1
import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentDetailView from "@/features/payment/views/PaymentDetailView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading payment" />}>
      <PaymentDetailView params={params} />
    </Suspense>
  );
}
