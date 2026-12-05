// hm:shell-v1
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/features/auth/lib/user";
import AppShell from "./AppShell";

/** Reads the signed-in user (request-time data, so it must sit inside <Suspense>) and wraps staff pages in the shell. */
export default async function StaffGate({ children }: { children: ReactNode }) {
  const user = await getUser();
  // Signed in but no user info saved yet (session from before the shell existed): clear it and sign in again once.
  if (!user || !user.role) redirect("/logout");
  if (user.role === "GUEST") redirect("/portal");

  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || "Staff";
  return (
    <AppShell user={{ name, firstName: user.firstName || name, email: user.email ?? "", role: user.role }}>
      {children}
    </AppShell>
  );
}
