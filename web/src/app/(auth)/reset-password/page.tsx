import type { Metadata } from "next";
import { Suspense } from "react";
import AuthFallback from "@/features/auth/components/AuthFallback";
import ResetPasswordView from "@/features/auth/views/ResetPasswordView";
import type { SearchParams } from "@/features/shared/types";

export const metadata: Metadata = {
  title: "Reset password",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<AuthFallback />}>
      <ResetPasswordView searchParams={searchParams} />
    </Suspense>
  );
}
