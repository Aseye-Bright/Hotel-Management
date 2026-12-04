import type { Metadata } from "next";
import { Suspense } from "react";
import AuthFallback from "@/features/auth/components/AuthFallback";
import LoginView from "@/features/auth/views/LoginView";
import type { SearchParams } from "@/features/shared/types";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to manage your stay.",
  robots: { index: false, follow: false },
};

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<AuthFallback />}>
      <LoginView searchParams={searchParams} />
    </Suspense>
  );
}
