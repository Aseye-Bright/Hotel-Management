import Link from "next/link";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import type { Search } from "@/features/shared/lib/search";
import { ROOMS_PATH } from "@/features/catalog/lib/constants";
import { fetchTrips } from "../api/queries";
import TripCard from "../components/TripCard";
import { ACTIVE, PORTAL_PATH } from "../lib/constants";
import { requireGuest } from "../lib/guard";

export default async function TripsView({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireGuest();
  const sp = await searchParams;
  const raw = Number(Array.isArray(sp.page) ? sp.page[0] : sp.page);
  const page = Number.isInteger(raw) && raw > 0 ? raw : 1;

  const res = await fetchTrips(page);
  if (!res.ok) return <LoadError message={res.message} href={PORTAL_PATH} back="Try again" />;

  const all = res.data.content ?? [];
  const isActive = (s?: string) => ACTIVE.some((a) => a === s);
  const current = all.filter((t) => isActive(t.status)).sort((a, b) => (a.checkInDate ?? "").localeCompare(b.checkInDate ?? ""));
  const past = all.filter((t) => !isActive(t.status)).sort((a, b) => (b.checkInDate ?? "").localeCompare(a.checkInDate ?? ""));
  const welcome = user.firstName ? `Welcome back, ${user.firstName}.` : "Welcome back.";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <ViewHead id="pt-h-trips" title="My trips" sub={welcome} />

      {all.length === 0 ? (
        <div className="flex flex-col items-start gap-4">
          <EmptyList title="You have no reservations yet." hint="Find a room and book your first stay." />
          <Link href={ROOMS_PATH} className="fy-primary fy-focus inline-flex h-12 items-center rounded-full px-6 text-[15px] font-medium">
            Browse rooms
          </Link>
        </div>
      ) : (
        <>
          {current.length > 0 ? (
            <section aria-labelledby="pt-h-current" className="flex flex-col gap-3">
              <h2 id="pt-h-current" className="px-1 text-[18px] font-semibold tracking-[-0.02em]">
                Current and upcoming
              </h2>
              <ul className="flex flex-col gap-3">
                {current.map((t) => (
                  <li key={t.id}>
                    <TripCard trip={t} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {past.length > 0 ? (
            <section aria-labelledby="pt-h-past" className="flex flex-col gap-3">
              <h2 id="pt-h-past" className="px-1 text-[18px] font-semibold tracking-[-0.02em]">
                Past and cancelled
              </h2>
              <ul className="flex flex-col gap-3">
                {past.map((t) => (
                  <li key={t.id}>
                    <TripCard trip={t} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}

      <PageLinks page={res.data.pageNumber ?? page} total={res.data.totalPages ?? 1} href={(p) => (p > 1 ? `${PORTAL_PATH}?page=${p}` : PORTAL_PATH)} />
    </div>
  );
}