import { getUser } from "@/features/auth/lib/user";
import { fetchRooms } from "../api/queries";
import { parseFilters } from "../lib/filters";
import RoomsBoard from "../components/RoomsBoard";
import RoomsError from "../components/RoomsError";

type Search = Promise<Record<string, string | string[] | undefined>>;

/** Everyone on staff sees rooms and can change a room's status; only admins add, edit or delete. */
export default async function RoomsView({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const user = await getUser();
  const filters = parseFilters(sp);

  const res = await fetchRooms(filters);
  if (!res.ok) return <RoomsError status={res.status} message={res.message} />;

  const page = res.data;
  return (
    <RoomsBoard
      rooms={page.content ?? []}
      filters={filters}
      pageNumber={page.pageNumber ?? filters.page}
      totalPages={page.totalPages ?? 1}
      totalElements={page.totalElements ?? 0}
      canManage={user?.role === "ADMIN"}
    />
  );
}