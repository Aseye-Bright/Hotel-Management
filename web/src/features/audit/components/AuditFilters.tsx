"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import { buildQuery } from "@/features/shared/lib/search";
import { ACTION_GROUPS, AUDIT_PATH, actionLabel } from "../lib/constants";
import type { AuditAction, AuditFilters as Filters } from "../types";

const ACTION_OPTIONS = [
  { options: [{ value: "", label: "All actions" }] },
  ...ACTION_GROUPS.map((g) => ({ label: g.label, options: g.actions.map((a) => ({ value: a as string, label: actionLabel(a) })) })),
];

/** Name / email search lives in the top bar (TopSearch). This keeps the action filter and the clear button. */
export default function AuditFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const search = filters.email ?? filters.name;
  const current: Record<string, string | undefined> = { action: filters.action, q: search, by: filters.email ? "email" : undefined };
  const go = (next: Record<string, string | undefined>) => start(() => router.replace(`${AUDIT_PATH}${buildQuery({ ...current, ...next })}`));

  const clearable = Boolean(filters.action || search);

  return (
    <div className={`mb-4 flex flex-wrap items-center gap-2.5 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <Dropdown
        label="Action"
        heading="Filter by action"
        value={filters.action ?? ""}
        onChange={(v) => go({ action: (v as AuditAction) || undefined })}
        groups={ACTION_OPTIONS}
        className="min-w-0 flex-1 sm:max-w-[240px]"
      />
      {clearable ? (
        <button type="button" onClick={() => go({ action: undefined, q: undefined, by: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground">
          <X className="h-4 w-4" aria-hidden="true" />
          Clear
        </button>
      ) : null}
      {search ? (
        <p className="sr-only" aria-live="polite">
          Showing records matching {search}
        </p>
      ) : null}
    </div>
  );
}