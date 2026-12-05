import type { ReactNode } from "react";
import PublicFooter from "@/features/catalog/components/PublicFooter";
import PublicNav from "@/features/catalog/components/PublicNav";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-3 sm:gap-6 sm:p-5">
      <PublicNav />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}