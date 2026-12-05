import type { components } from "@/features/shared/api/schema";

export type Settings = components["schemas"]["SettingsResponse"];
export type Network = NonNullable<Settings["momoNetwork"]>;
export type FieldName = "momoNumber" | "momoAccountName" | "momoNetwork" | "depositPercent" | "holdMinutes" | "freeCancellationHours";
export type FieldErrors = Partial<Record<FieldName, string>>;
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type ActionState = { ok: boolean; message?: string; errors?: FieldErrors; values?: Partial<Record<FieldName, string>> } | null;