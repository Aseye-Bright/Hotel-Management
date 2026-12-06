// hm:dash-v1
import { getUser } from "@/features/auth/lib/user";
import { connection } from "next/server";
import { headers } from "next/headers";
import { fetchOverview, fetchToday } from "../api/queries";
import { resolveRange } from "../lib/range";
import { toOverviewView } from "../lib/overview";
import DashboardError from "../components/DashboardError";
import AdminDashboardView from "./AdminDashboardView";
import FrontDeskView from "./FrontDeskView";

type Search = Promise<Record<string, string | string[] | undefined>>;

/** Admins get the overview plus today; receptionists get the front desk board. */
export default async function DashboardView({ searchParams }: { searchParams: Search }) {
  // Request-time data first: with cacheComponents the current date below is only allowed after it.
  const sp = await searchParams;
  const user = await getUser();
  // Next 16.3+ wants an explicit request-time wait before the clock is read (resolveRange).
  await connection();

  if (user?.role === "ADMIN") {
    const phone = /Mobi|Android|iPhone|iPod/i.test((await headers()).get("user-agent") ?? "");
    const range = resolveRange(sp.range, phone ? "7d" : undefined);
    const [today, overview] = await Promise.all([fetchToday(), fetchOverview(range)]);
    if (!today.ok) return <DashboardError status={today.status} message={today.message} />;
    if (!overview.ok) return <DashboardError status={overview.status} message={overview.message} />;
    return <AdminDashboardView today={today.data} overview={toOverviewView(overview.data)} range={range.preset.id} from={range.from} to={range.to} />;
  }

  const today = await fetchToday();
  if (!today.ok) return <DashboardError status={today.status} message={today.message} />;
  return <FrontDeskView today={today.data} />;
}
