import type { Metadata } from "next";
import { Suspense } from "react";
import StaffView from "@/features/staff/views/StaffView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Staff", robots: { index: false } };

export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading staff" />}>
      <StaffView searchParams={searchParams} />
    </Suspense>
  );
}