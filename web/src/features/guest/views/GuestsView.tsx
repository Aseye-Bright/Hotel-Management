import { getUser } from "@/features/auth/lib/user";
import { fetchGuests } from "../api/queries";
import { parseFilters } from "../lib/filters";
import GuestsBoard from "../components/GuestsBoard";
import GuestsError from "../components/GuestsError";

type Search = Promise<Record<string, string | string[] | undefined>>;

/** All staff can add and edit guests; only admins delete them. */
export default async function GuestsView({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const user = await getUser();
  const filters = parseFilters(sp);

  const res = await fetchGuests(filters);
  if (!res.ok) return <GuestsError status={res.status} message={res.message} />;

  const page = res.data;
  return (
    <GuestsBoard
      guests={page.content ?? []}
      filters={filters}
      pageNumber={page.pageNumber ?? filters.page}
      totalPages={page.totalPages ?? 1}
      totalElements={page.totalElements ?? 0}
      canDelete={user?.role === "ADMIN"}
    />
  );
}