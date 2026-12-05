import { ROLE_LABEL } from "@/features/shared/constants/nav";
import type { StaffRole } from "../types";

export const STAFF_PATH = "/dashboard/staff";
export const PAGE_SIZE = 20;
export const STAFF_ROLES: StaffRole[] = ["ADMIN", "RECEPTIONIST"];
export const ROLE_OPTIONS = STAFF_ROLES.map((r) => ({ value: r, label: ROLE_LABEL[r] }));