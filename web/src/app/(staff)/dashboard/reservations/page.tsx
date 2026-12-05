import type { Metadata } from "next";
import { Suspense } from "react";
import ReservationsView from "@/features/reservation/views/ReservationsView";
import ReservationsSkeleton from "@/features/reservation/components/ReservationsSkeleton";

export const metadata: Metadata = { title: "Reservations", robots: { index: false } };

export default function ReservationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<ReservationsSkeleton />}>
      <ReservationsView searchParams={searchParams} />
    </Suspense>
  );
}