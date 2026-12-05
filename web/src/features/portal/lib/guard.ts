import "server-only";
import { redirect } from "next/navigation";
import { getViewer } from "@/features/catalog/api/viewer";

/** The portal is for guests. Signed-out visitors are already sent to /login by the proxy; staff belong on the dashboard. */
export async function requireGuest() {
  const user = await getViewer();
  if (!user) redirect("/login");
  if (user.role !== "GUEST") redirect("/dashboard");
  return user;
}