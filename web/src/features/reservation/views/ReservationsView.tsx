import { fetchReservations } from "../api/queries";
import { parseFilters } from "../lib/filters";
import ReservationsBoard from "../components/ReservationsBoard";
import ReservationsError from "../components/ReservationsError";

type Search = Promise<Record<string, string | string[] | undefined>>;

/** The booking list. Any member of staff can create bookings and run check-in, check-out and cancel. */
export default async function ReservationsView({ searchParams }: { searchParams: Search }) {
  const filters = parseFilters(await searchParams);

  const res = await fetchReservations(filters);
  if (!res.ok) return <ReservationsError status={res.status} message={res.message} />;

  const page = res.data;
  return (
    <ReservationsBoard
      items={page.content ?? []}
      filters={filters}
      pageNumber={page.pageNumber ?? filters.page}
      totalPages={page.totalPages ?? 1}
      totalElements={page.totalElements ?? 0}
    />
  );
}