import type { Metadata } from "next";
import { Suspense } from "react";
import CalendarView from "@/features/calendar/views/CalendarView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Calendar", robots: { index: false } };

export default function CalendarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading calendar" />}>
      <CalendarView searchParams={searchParams} />
    </Suspense>
  );
}