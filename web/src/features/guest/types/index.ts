import type { components } from "@/features/shared/api/schema";

export type Guest = components["schemas"]["GuestResponse"];
export type GuestPage = components["schemas"]["PageResponseGuestResponse"];
export type IdType = NonNullable<Guest["idType"]>;
/** The field the search box looks in. Each one is its own filter on the backend. */
export type SearchBy = "name" | "phone" | "email" | "idNumber";

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };

export type GuestFilters = { page: number; by: SearchBy; q?: string };

export type FieldName = "firstName" | "lastName" | "phone" | "email" | "idType" | "idNumber";
export type FieldErrors = Partial<Record<FieldName, string>>;

/** What a guest form or action hands back. `values` lets a failed form keep what the person typed. */
export type ActionState = {
  ok: boolean;
  message?: string;
  errors?: FieldErrors;
  values?: Partial<Record<FieldName, string>>;
} | null;