import { Suspense } from "react";
import HomeView from "@/features/catalog/views/HomeView";
import PageSkeleton from "@/features/shared/components/ui/PageSkeleton";

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <HomeView />
    </Suspense>
  );
}