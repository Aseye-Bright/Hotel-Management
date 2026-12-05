// hm:dash-v1
import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardView from "@/features/dashboard/views/DashboardView";
import DashboardSkeleton from "@/features/dashboard/components/DashboardSkeleton";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default function DashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardView searchParams={searchParams} />
    </Suspense>
  );
}
