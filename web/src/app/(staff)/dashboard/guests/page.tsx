import type { Metadata } from "next";
import { Suspense } from "react";
import GuestsView from "@/features/guest/views/GuestsView";
import GuestsSkeleton from "@/features/guest/components/GuestsSkeleton";

export const metadata: Metadata = { title: "Guests", robots: { index: false } };

export default function GuestsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<GuestsSkeleton />}>
      <GuestsView searchParams={searchParams} />
    </Suspense>
  );
}