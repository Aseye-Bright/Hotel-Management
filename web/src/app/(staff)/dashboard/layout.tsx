// hm:shell-v1
import type { ReactNode } from "react";
import { Suspense } from "react";
import StaffGate from "@/features/shared/components/layout/StaffGate";

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-[100dvh]" aria-busy="true" />}>
      <StaffGate>{children}</StaffGate>
    </Suspense>
  );
}
