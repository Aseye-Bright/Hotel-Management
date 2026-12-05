import type { Metadata } from "next";
import RoomsBrowseView from "@/features/catalog/views/RoomsBrowseView";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = {
  title: "Rooms",
  description: "Browse our rooms and check availability for your dates.",
};

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return <RoomsBrowseView searchParams={searchParams} />;
}