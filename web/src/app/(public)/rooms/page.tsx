import { Suspense } from "react";
import type { Metadata } from "next";
import RoomsBrowseView from "@/features/catalog/views/RoomsBrowseView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = {
  title: "Rooms",
  description: "Browse our rooms and check availability for your dates.",
};

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RoomsBrowseView searchParams={searchParams} />
    </Suspense>
  );
}