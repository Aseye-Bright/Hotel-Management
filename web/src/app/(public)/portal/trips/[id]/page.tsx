import { Suspense } from "react";
import type { Metadata } from "next";
import TripDetailView from "@/features/portal/views/TripDetailView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";

export const metadata: Metadata = { title: "Trip details", robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TripDetailView params={params} />
    </Suspense>
  );
}