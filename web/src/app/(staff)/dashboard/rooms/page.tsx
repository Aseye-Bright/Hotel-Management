import type { Metadata } from "next";
import { Suspense } from "react";
import RoomsView from "@/features/room/views/RoomsView";
import RoomsSkeleton from "@/features/room/components/RoomsSkeleton";

export const metadata: Metadata = { title: "Rooms", robots: { index: false } };

export default function RoomsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<RoomsSkeleton />}>
      <RoomsView searchParams={searchParams} />
    </Suspense>
  );
}