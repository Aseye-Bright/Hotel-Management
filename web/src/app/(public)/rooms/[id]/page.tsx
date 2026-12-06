import { Suspense } from "react";
import type { Metadata } from "next";
import RoomPublicView from "@/features/catalog/views/RoomPublicView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Room details" };

export default function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RoomPublicView params={params} searchParams={searchParams} />
    </Suspense>
  );
}