import type { IdType, Profile } from "../types/profile";

export const ID_TYPES: { value: IdType; label: string }[] = [
  { value: "NATIONAL_ID", label: "National ID (Ghana Card)" },
  { value: "PASSPORT", label: "Passport" },
  { value: "DRIVERS_LICENSE", label: "Driver's licence" },
  { value: "OTHER", label: "Other" },
];

/** The backend has no "complete" flag: a guest can book once all of these are filled in. */
export const isComplete = (p?: Profile) => Boolean(p && p.firstName && p.lastName && p.phone && p.idType && p.idNumber);