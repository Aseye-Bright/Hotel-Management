import type { Metadata } from "next";
import { Suspense } from "react";
import AuthFallback from "@/features/auth/components/AuthFallback";
import VerifyEmailView from "@/features/auth/views/VerifyEmailView";
import type { SearchParams } from "@/features/shared/types";

export const metadata: Metadata = {
  title: "Verify email",
  robots: { index: false, follow: false },
};

export default function VerifyEmailPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<AuthFallback />}>
      <VerifyEmailView searchParams={searchParams} />
    </Suspense>
  );
}
