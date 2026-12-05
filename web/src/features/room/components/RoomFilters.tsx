"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { ROOMS_PATH, ROOM_STATUSES, ROOM_TYPES, STATUS_LABEL, TYPE_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { RoomFilters as Filters } from "../types";

function Group<T extends string>({ label, all, options, value, onPick }: { label: string; all: string; options: { id: T; label: string }[]; value?: T; onPick: (v?: T) => void }) {
  const cls = (on: boolean) =>
    `fy-focus h-9 flex-none whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors ${
      on ? "bg-[var(--fy-soft)] text-foreground shadow-[inset_0_0_0_2px_var(--fy-600)]" : "bg-card text-muted-foreground shadow-[inset_0_0_0_1.5px_var(--border)] hover:text-foreground"
    }`;
  return (
    <div role="group" aria-label={label} className="fy-noscroll flex gap-1.5 overflow-x-auto">
      <button type="button" aria-pressed={!value} onClick={() => onPick(undefined)} className={cls(!value)}>
        {all}
      </button>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onPick(o.id)} className={cls(value === o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function RoomFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(filters.q ?? "");

  const go = (next: Partial<Filters>) => start(() => router.replace(`${ROOMS_PATH}${toQuery({ ...filters, page: 1, ...next })}`));
  const search = (e: FormEvent) => {
    e.preventDefault();
    go({ q: q.trim() || undefined });
  };

  return (
    <div className={`mb-4 grid gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <form role="search" onSubmit={search} className="relative sm:max-w-[360px]">
        <label htmlFor="rooms-search" className="sr-only">
          Search by room number
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-foreground" aria-hidden="true" />
        <input
          id="rooms-search"
          type="search"
          autoComplete="off"
          value={q}
          maxLength={20}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search room number"
          className="fy-focus h-11 w-full rounded-full border-0 bg-card pl-11 pr-10 text-[15px] text-foreground outline-none placeholder:text-[var(--fy-faint)] [&::-webkit-search-cancel-button]:hidden"
        />
        {q ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQ("");
              go({ q: undefined });
            }}
            className="fy-focus absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </form>
      <div className="flex flex-wrap gap-x-5 gap-y-2.5">
        <Group label="Room type" all="All types" options={ROOM_TYPES.map((t) => ({ id: t, label: TYPE_LABEL[t] }))} value={filters.type} onPick={(type) => go({ type })} />
        <Group label="Room status" all="Any status" options={ROOM_STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] }))} value={filters.status} onPick={(status) => go({ status })} />
      </div>
    </div>
  );
}