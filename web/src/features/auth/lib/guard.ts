import "server-only";
import { redirect } from "next/navigation";
import { getUser } from "./user";

/** For admin-only pages. Reads the signed-in user (request-time data, so call it inside <Suspense>) and sends everyone else back to the dashboard. */
export async function requireAdmin() {
  const user = await getUser();
  if (!user) redirect("/logout");
  if (user.role !== "ADMIN") redirect("/dashboard");
  return user;
}