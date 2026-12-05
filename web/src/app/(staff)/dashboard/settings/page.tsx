import type { Metadata } from "next";
import { Suspense } from "react";
import SettingsView from "@/features/settings/views/SettingsView";
import { ListSkeleton } from "@/features/shared/components/ui/ListStates";

export const metadata: Metadata = { title: "Settings", robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<ListSkeleton label="Loading settings" />}>
      <SettingsView />
    </Suspense>
  );
}