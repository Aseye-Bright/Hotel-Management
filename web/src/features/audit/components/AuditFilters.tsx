"use client";

import { useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import { buildQuery } from "@/features/shared/lib/search";
import { ACTION_GROUPS, AUDIT_PATH, actionLabel } from "../lib/constants";
import type { AuditAction, AuditFilters as Filters } from "../types";

const field = "fy-focus h-11 min-w-0 flex-1 rounded-full border-0 bg-card px-4 text-[14.5px] text-foreground sm:max-w-[240px]";

const ACTION_OPTIONS = [
  { options: [{ value: "", label: "All actions" }] },
  ...ACTION_GROUPS.map((g) => ({ label: g.label, options: g.actions.map((a) => ({ value: a as string, label: actionLabel(a) })) })),
];

export default function AuditFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const current: Record<string, string | undefined> = { action: filters.action, email: filters.email, name: filters.name };
  const go = (next: Record<string, string | undefined>) => start(() => router.replace(`${AUDIT_PATH}${buildQuery({ ...current, ...next })}`));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    go({ email: String(data.get("email") ?? "").trim(), name: String(data.get("name") ?? "").trim() });
  };

  const clearable = Boolean(filters.action || filters.email || filters.name);

  return (
    <form key={`${filters.action ?? ""}|${filters.email ?? ""}|${filters.name ?? ""}`} onSubmit={submit} className={`mb-4 flex flex-wrap items-center gap-2.5 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <Dropdown
        label="Action"
        heading="Filter by action"
        value={filters.action ?? ""}
        onChange={(v) => go({ action: (v as AuditAction) || undefined })}
        groups={ACTION_OPTIONS}
        className="min-w-0 flex-1 sm:max-w-[240px]"
      />
      <input name="name" defaultValue={filters.name ?? ""} maxLength={80} placeholder="Person's name" aria-label="Person's name" className={field} />
      <input name="email" defaultValue={filters.email ?? ""} maxLength={80} placeholder="Email" aria-label="Email" className={field} />
      <button type="submit" className="fy-primary fy-focus inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium">
        <Search className="h-4 w-4" aria-hidden="true" />
        Search
      </button>
      {clearable ? (
        <button type="button" onClick={() => go({ action: undefined, email: undefined, name: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground">
          <X className="h-4 w-4" aria-hidden="true" />
          Clear
        </button>
      ) : null}
    </form>
  );
}