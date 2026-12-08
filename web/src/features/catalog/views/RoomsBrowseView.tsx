import { connection } from "next/server";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import type { Search } from "@/features/shared/lib/search";
import { fetchPublicRooms } from "../api/queries";
import BackToTop from "../components/BackToTop";
import PublicRoomCard from "../components/PublicRoomCard";
import RoomsFilterBar from "../components/RoomsFilterBar";
import { ROOMS_PATH } from "../lib/constants";
import { parseFilters, stayLabel, toQuery } from "../lib/filters";

export default async function RoomsBrowseView({ searchParams }: { searchParams: Promise<Search> }) {
  await connection();
  const { filters, issue } = parseFilters(await searchParams);
  const res = await fetchPublicRooms(filters);

  const active = Boolean(
    filters.type || filters.guests || filters.minPrice !== undefined || filters.maxPrice !== undefined || filters.checkInDate || issue,
  );

  const search = <RoomsFilterBar filters={filters} issue={issue} />;

  if (!res.ok) {
    return (
      <>
        <ViewHead id="pub-h-rooms" title="Rooms" sub="Find a place to stay." />
        {search}
        <LoadError message={res.message} href={ROOMS_PATH} back="Try again" />
      </>
    );
  }

  const rooms = res.data.content ?? [];
  const total = res.data.totalElements ?? 0;
  const noun = total === 1 ? "room" : "rooms";
  const sub =
    filters.checkInDate && filters.checkOutDate
      ? `${total} ${noun} free from ${stayLabel(filters.checkInDate, filters.checkOutDate)}.`
      : `${total} ${noun}${active ? " match your search" : ""}. Add your dates to see what is free.`;

  return (
    <div className="flex flex-col gap-5">
      <ViewHead id="pub-h-rooms" title="Rooms" sub={sub} />
      {search}
      {rooms.length === 0 ? (
        <EmptyList
          title={active ? "No rooms match your search." : "No rooms to show yet."}
          hint={active ? "Try different dates, fewer guests or a wider price range." : "Please check back soon."}
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((r) => (
            <li key={r.id} className="contents">
              <PublicRoomCard room={r} stay={filters} />
            </li>
          ))}
        </ul>
      )}
      <PageLinks page={res.data.pageNumber ?? filters.page} total={res.data.totalPages ?? 1} href={(page) => `${ROOMS_PATH}${toQuery({ ...filters, page })}`} />
      <BackToTop />
    </div>
  );
}