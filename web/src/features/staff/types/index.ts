import type { components } from "@/features/shared/api/schema";

export type StaffMember = components["schemas"]["StaffResponse"];
export type StaffPage = components["schemas"]["PageResponseStaffResponse"];
export type StaffRole = "ADMIN" | "RECEPTIONIST";
export type FieldName = "email" | "firstName" | "lastName" | "role";
export type FieldErrors = Partial<Record<FieldName, string>>;
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type ActionState = { ok: boolean; message?: string; errors?: FieldErrors; values?: Partial<Record<FieldName, string>> } | null;