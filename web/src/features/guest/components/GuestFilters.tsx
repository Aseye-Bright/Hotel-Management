"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { GUESTS_PATH, SEARCH_BY } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { GuestFilters as Filters, SearchBy } from "../types";

export default function GuestFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(filters.q ?? "");
  const [by, setBy] = useState<SearchBy>(filters.by);
  const current = SEARCH_BY.find((o) => o.id === by) ?? SEARCH_BY[0];

  const go = (next: Partial<Filters>) => start(() => router.replace(`${GUESTS_PATH}${toQuery({ page: 1, by, q, ...next })}`));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    go({ q: q.trim() || undefined });
  };

  return (
    <form role="search" onSubmit={submit} className={`mb-4 flex flex-wrap gap-2.5 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <label htmlFor="guests-by" className="sr-only">
        Search by
      </label>
      <select
        id="guests-by"
        value={by}
        onChange={(e) => {
          const next = e.target.value as SearchBy;
          setBy(next);
          if (q.trim()) go({ by: next });
        }}
        className="fy-focus h-11 rounded-full border-0 bg-card px-4 text-[14.5px] font-medium text-foreground"
      >
        {SEARCH_BY.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      <div className="relative min-w-[220px] flex-1 sm:max-w-[380px]">
        <label htmlFor="guests-q" className="sr-only">
          {current.placeholder}
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-foreground" aria-hidden="true" />
        <input
          id="guests-q"
          type="search"
          autoComplete="off"
          value={q}
          maxLength={40}
          onChange={(e) => setQ(e.target.value)}
          placeholder={current.placeholder}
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
      </div>
    </form>
  );
}