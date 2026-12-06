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
  /** Billing / Payments style: each "search by" choice is its own URL parameter (number=, guest=...). Replaces param and by. */
  fields?: readonly { param: string; label: string; placeholder: string }[];
};

/** Audit log: one box, with a Name / Email switch like Guests. */
const AUDIT_SEARCH_BY = [
  { id: "name", label: "Name", placeholder: "Search by name" },
  { id: "email", label: "Email", placeholder: "Search by email" },
] as const;

/** One place that says which pages have a search box in the top bar, and what it drives. */
export const TOP_SEARCH: TopSearchConfig[] = [
  { path: "/dashboard/reservations", param: "name", placeholder: "Search guest name", maxLength: 80 },
  { path: "/dashboard/rooms", param: "q", placeholder: "Search room number", maxLength: 20 },
  { path: "/dashboard/guests", param: "q", placeholder: "Search guests", maxLength: 40, by: { param: "by", fallback: "name", options: SEARCH_BY } },
  { path: "/dashboard/audit", param: "q", placeholder: "Search audit log", maxLength: 80, by: { param: "by", fallback: "name", options: AUDIT_SEARCH_BY } },
  {
    path: "/dashboard/billing",
    param: "number",
    placeholder: "Search invoices",
    maxLength: 80,
    fields: [
      { param: "number", label: "Invoice number", placeholder: "Search by invoice number" },
      { param: "guest", label: "Guest name", placeholder: "Search by guest name" },
    ],
  },
  {
    path: "/dashboard/payments",
    param: "code",
    placeholder: "Search payments",
    maxLength: 80,
    fields: [
      { param: "code", label: "Code", placeholder: "Search by code" },
      { param: "txn", label: "Transaction ID", placeholder: "Search by transaction ID" },
    ],
  },
];

export function searchFor(pathname: string): TopSearchConfig | undefined {
  return TOP_SEARCH.find((c) => c.path === pathname);
}