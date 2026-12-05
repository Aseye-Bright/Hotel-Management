"use client";
// hm:pay-v1

import { useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { buildQuery } from "@/features/shared/lib/search";

type Props = {
  path: string;
  label: string;
  statuses: { value: string; label: string }[];
  status?: string;
  fields: { name: string; label: string; value?: string }[];
  /** Set when the list is narrowed to one booking. */
  reservation?: string;
};

export default function ListFilters({ path, label, statuses, status, fields, reservation }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const current: Record<string, string | undefined> = { status, reservation, ...Object.fromEntries(fields.map((f) => [f.name, f.value])) };
  const go = (next: Record<string, string | undefined>) => start(() => router.replace(`${path}${buildQuery({ ...current, ...next })}`));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    go(Object.fromEntries(fields.map((f) => [f.name, String(data.get(f.name) ?? "").trim()])));
  };

  const chip = (on: boolean) =>
    `fy-focus h-9 flex-none whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors ${
      on ? "bg-[var(--fy-soft)] text-foreground shadow-[inset_0_0_0_2px_var(--fy-600)]" : "bg-card text-muted-foreground shadow-[inset_0_0_0_1.5px_var(--border)] hover:text-foreground"
    }`;
  const clearable = fields.some((f) => f.value) || reservation;

  return (
    <div className={`mb-4 grid gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div role="group" aria-label={label} className="fy-noscroll flex gap-1.5 overflow-x-auto">
        {[{ value: "", label: "All" }, ...statuses].map((s) => {
          const on = (status ?? "") === s.value;
          return (
            <button key={s.value} type="button" aria-pressed={on} onClick={() => go({ status: s.value })} className={chip(on)}>
              {s.label}
            </button>
          );
        })}
      </div>
      <form key={fields.map((f) => f.value ?? "").join("|")} onSubmit={submit} className="flex flex-wrap items-center gap-2.5">
        {fields.map((f) => (
          <input key={f.name} name={f.name} defaultValue={f.value ?? ""} maxLength={80} placeholder={f.label} aria-label={f.label} className="fy-focus h-11 min-w-0 flex-1 rounded-full border-0 bg-card px-4 text-[14.5px] text-foreground sm:max-w-[240px]" />
        ))}
        <button type="submit" className="fy-primary fy-focus inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium">
          <Search className="h-4 w-4" aria-hidden="true" />
          Search
        </button>
        {clearable ? (
          <button type="button" onClick={() => go({ reservation: undefined, ...Object.fromEntries(fields.map((f) => [f.name, undefined])) })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground">
            <X className="h-4 w-4" aria-hidden="true" />
            {reservation ? "Clear (one booking only)" : "Clear"}
          </button>
        ) : null}
      </form>
    </div>
  );
}
