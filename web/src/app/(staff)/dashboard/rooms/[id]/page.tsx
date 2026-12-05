import type { Metadata } from "next";
import { Suspense } from "react";
import RoomDetailView from "@/features/room/views/RoomDetailView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Room", robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading room" />}>
      <RoomDetailView params={params} />
    </Suspense>
  );
}