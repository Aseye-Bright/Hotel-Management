import { Suspense } from "react";
import type { Metadata } from "next";
import TripsView from "@/features/portal/views/TripsView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "My trips", robots: { index: false } };

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TripsView searchParams={searchParams} />
    </Suspense>
  );
}