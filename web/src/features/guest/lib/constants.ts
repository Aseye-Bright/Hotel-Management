import type { IdType, SearchBy } from "../types";

export const GUESTS_PATH = "/dashboard/guests";
export const PAGE_SIZE = 12;

export const ID_TYPES: IdType[] = ["NATIONAL_ID", "PASSPORT", "DRIVERS_LICENSE", "OTHER"];
export const ID_TYPE_LABEL: Record<IdType, string> = {
  NATIONAL_ID: "National ID",
  PASSPORT: "Passport",
  DRIVERS_LICENSE: "Driver's licence",
  OTHER: "Other ID",
};

export const SEARCH_BY: { id: SearchBy; label: string; placeholder: string }[] = [
  { id: "name", label: "Name", placeholder: "Search by name" },
  { id: "phone", label: "Phone", placeholder: "Search by phone" },
  { id: "email", label: "Email", placeholder: "Search by email" },
  { id: "idNumber", label: "ID number", placeholder: "Search by ID number" },
];