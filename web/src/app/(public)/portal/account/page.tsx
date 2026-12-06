import { Suspense } from "react";
import type { Metadata } from "next";
import AccountPageView from "@/features/portal/views/AccountPageView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AccountPageView />
    </Suspense>
  );
}