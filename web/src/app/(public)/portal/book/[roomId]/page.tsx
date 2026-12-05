import type { Metadata } from "next";
import BookView from "@/features/portal/views/BookView";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Confirm your stay", robots: { index: false } };

export default function Page({ params, searchParams }: { params: Promise<{ roomId: string }>; searchParams: Promise<Search> }) {
  return <BookView params={params} searchParams={searchParams} />;
}