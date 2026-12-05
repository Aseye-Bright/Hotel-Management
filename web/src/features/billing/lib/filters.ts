// hm:pay-v1
import { UUID, one, pageOf, type Search } from "@/features/shared/lib/search";
import type { InvFilters } from "../types";
import { STATUSES } from "./constants";

export function parseFilters(sp: Search): InvFilters {
  const reservation = one(sp, "reservation");
  return {
    page: pageOf(sp),
    status: STATUSES.find((s) => s === one(sp, "status")),
    number: one(sp, "number"),
    guest: one(sp, "guest"),
    reservation: reservation && UUID.test(reservation) ? reservation : undefined,
  };
}
