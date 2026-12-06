import { Suspense } from "react";
import type { Metadata } from "next";
import ProfileView from "@/features/portal/views/ProfileView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";

export const metadata: Metadata = { title: "Your profile", robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProfileView />
    </Suspense>
  );
}