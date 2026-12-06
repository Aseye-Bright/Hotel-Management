// hm:shell-v1
import { SEARCH_BY } from "@/features/guest/lib/constants";

export type TopSearchConfig = {
  /** Exact page path this search belongs to. Detail pages (e.g. /dashboard/rooms/123) get no search. */
  path: string;
  /** URL parameter the page already reads. */
  param: string;
  placeholder: string;
  maxLength: number;
  /** Optional "search by" dropdown, as on the Guests page. */
  by?: { param: string; fallback: string; options: readonly { id: string; label: string; placeholder: string }[] };
};

/** One place that says which pages have a search box in the top bar, and what it drives. */
export const TOP_SEARCH: TopSearchConfig[] = [
  { path: "/dashboard/reservations", param: "name", placeholder: "Search guest name", maxLength: 80 },
  { path: "/dashboard/rooms", param: "q", placeholder: "Search room number", maxLength: 20 },
  { path: "/dashboard/guests", param: "q", placeholder: "Search guests", maxLength: 40, by: { param: "by", fallback: "name", options: SEARCH_BY } },
];

export function searchFor(pathname: string): TopSearchConfig | undefined {
  return TOP_SEARCH.find((c) => c.path === pathname);
}