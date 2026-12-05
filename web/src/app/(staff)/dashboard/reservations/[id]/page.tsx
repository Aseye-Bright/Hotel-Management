import type { Metadata } from "next";
import { Suspense } from "react";
import ReservationDetailView from "@/features/reservation/views/ReservationDetailView";
import ReservationsSkeleton from "@/features/reservation/components/ReservationsSkeleton";

export const metadata: Metadata = { title: "Reservation", robots: { index: false } };

export default function ReservationPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ReservationsSkeleton />}>
      <ReservationDetailView params={params} />
    </Suspense>
  );
}