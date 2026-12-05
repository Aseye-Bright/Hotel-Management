import type { components } from "@/features/shared/api/schema";

export type Me = components["schemas"]["UserDetailedResponse"];
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type FieldName = "otp" | "password" | "confirm";
export type FieldErrors = Partial<Record<FieldName, string>>;
export type ActionState = { ok: boolean; message?: string; errors?: FieldErrors; values?: { otp?: string } } | null;