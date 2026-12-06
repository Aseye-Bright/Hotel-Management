import { one, pageOf, type Search } from "@/features/shared/lib/search";
import type { AuditFilters } from "../types";
import { ACTIONS } from "./constants";

export function parseFilters(sp: Search): AuditFilters {
  // The top bar search sends q plus by (name or email); the API still gets them as name / email.
  const q = one(sp, "q");
  const byEmail = one(sp, "by") === "email";
  return {
    page: pageOf(sp),
    action: ACTIONS.find((a) => a === one(sp, "action")),
    email: byEmail ? q : undefined,
    name: byEmail ? undefined : q,
  };
}