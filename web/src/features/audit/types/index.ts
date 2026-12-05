import type { components } from "@/features/shared/api/schema";

export type Audit = components["schemas"]["AuditResponse"];
export type AuditPage = components["schemas"]["PageResponseAuditResponse"];
export type AuditAction = NonNullable<Audit["action"]>;
export type AuditFilters = { page: number; action?: AuditAction; email?: string; name?: string };
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };