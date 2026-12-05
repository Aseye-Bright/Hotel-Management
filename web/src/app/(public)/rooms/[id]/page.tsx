import type { Metadata } from "next";
import RoomPublicView from "@/features/catalog/views/RoomPublicView";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Room details" };

export default function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Search> }) {
  return <RoomPublicView params={params} searchParams={searchParams} />;
}