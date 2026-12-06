import type { Metadata } from "next";
import { Suspense } from "react";
import AuthFallback from "@/features/auth/components/AuthFallback";
import ConfirmEmailView from "@/features/auth/views/ConfirmEmailView";
import type { SearchParams } from "@/features/shared/types";

export const metadata: Metadata = {
  title: "Confirm email",
  robots: { index: false, follow: false },
};

export default function ConfirmEmailPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<AuthFallback />}>
      <ConfirmEmailView searchParams={searchParams} />
    </Suspense>
  );
}