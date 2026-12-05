import { one, pageOf, type Search } from "@/features/shared/lib/search";
import type { AuditFilters } from "../types";
import { ACTIONS } from "./constants";

export function parseFilters(sp: Search): AuditFilters {
  return {
    page: pageOf(sp),
    action: ACTIONS.find((a) => a === one(sp, "action")),
    email: one(sp, "email"),
    name: one(sp, "name"),
  };
}