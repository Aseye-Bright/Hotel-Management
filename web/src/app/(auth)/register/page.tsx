import type { Metadata } from "next";
import RegisterView from "@/features/auth/views/RegisterView";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create an account to book rooms and track your reservations.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <RegisterView />;
}
