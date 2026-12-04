import type { Metadata } from "next";
import ForgotPasswordView from "@/features/auth/views/ForgotPasswordView";

export const metadata: Metadata = {
  title: "Forgot password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />;
}
