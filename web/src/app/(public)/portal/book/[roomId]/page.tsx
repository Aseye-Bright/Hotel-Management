import { Suspense } from "react";
import type { Metadata } from "next";
import BookView from "@/features/portal/views/BookView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Confirm your stay", robots: { index: false } };

export default function Page({ params, searchParams }: { params: Promise<{ roomId: string }>; searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BookView params={params} searchParams={searchParams} />
    </Suspense>
  );
}