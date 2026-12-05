// hm:pay-v1
import { UUID, one, pageOf, type Search } from "@/features/shared/lib/search";
import type { PayFilters } from "../types";
import { STATUSES } from "./constants";

export function parseFilters(sp: Search): PayFilters {
  const reservation = one(sp, "reservation");
  return {
    page: pageOf(sp),
    status: STATUSES.find((s) => s === one(sp, "status")),
    code: one(sp, "code"),
    txn: one(sp, "txn"),
    reservation: reservation && UUID.test(reservation) ? reservation : undefined,
  };
}
