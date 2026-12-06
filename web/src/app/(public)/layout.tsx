import { Suspense, type ReactNode } from "react";
import PublicFooter from "@/features/catalog/components/PublicFooter";
import PublicNav from "@/features/catalog/components/PublicNav";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-3 sm:gap-6 sm:p-5">
      <Suspense fallback={<div aria-hidden="true" className="h-[66px] rounded-[22px] bg-muted sm:rounded-[26px]" />}>
        <PublicNav />
      </Suspense>
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}