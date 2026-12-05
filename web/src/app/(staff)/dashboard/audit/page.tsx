import type { Metadata } from "next";
import { Suspense } from "react";
import AuditView from "@/features/audit/views/AuditView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";
import type { Search } from "@/features/shared/lib/search";

export const metadata: Metadata = { title: "Audit log", robots: { index: false } };

export default function Page({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <Suspense fallback={<ListSkeleton label="Loading the audit log" />}>
      <AuditView searchParams={searchParams} />
    </Suspense>
  );
}