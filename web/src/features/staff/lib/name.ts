import type { StaffMember } from "../types";

export function staffName(m: StaffMember) {
  return [m.firstName, m.lastName].filter(Boolean).join(" ") || m.email || "this person";
}