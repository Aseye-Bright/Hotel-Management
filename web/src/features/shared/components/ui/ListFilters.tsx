"use client";
// hm:pay-v1

import { useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import SearchPill from "@/features/shared/components/ui/SearchPill";
import Seg from "@/features/shared/components/ui/Seg";
import { searchFor } from "@/features/shared/constants/search";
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

  const options = [{ id: "", label: "All" }, ...statuses.map((s) => ({ id: s.value, label: s.label }))];
  const fill = options.length <= 4;
  const clearable = fields.some((f) => f.value) || reservation;
  // Pages with a box in the top bar (see constants/search.ts) don't need a search row of their own.
  const inTopBar = Boolean(searchFor(path));

  const clear = clearable ? (
    <button type="button" onClick={() => go({ reservation: undefined, ...Object.fromEntries(fields.map((f) => [f.name, undefined])) })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground">
      <X className="h-4 w-4" aria-hidden="true" />
      {reservation ? "Clear (one booking only)" : "Clear"}
    </button>
  ) : null;

  return (
    <div className={`mb-4 grid grid-cols-1 gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <Seg id="list-status" label={label} options={options} value={status ?? ""} onChange={(v) => go({ status: v })} fill={fill} />
        {inTopBar ? clear : null}
      </div>
      {inTopBar ? null : (
        <form key={fields.map((f) => f.value ?? "").join("|")} onSubmit={submit} className="flex flex-wrap items-center gap-2.5">
          <SearchPill fields={fields} />
          <button type="submit" className="fy-primary fy-focus inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium">
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </button>
          {clear}
        </form>
      )}
    </div>
  );
}