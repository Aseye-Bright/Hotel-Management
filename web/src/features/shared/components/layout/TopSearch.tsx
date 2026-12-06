// hm:shell-v1
"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchFor } from "@/features/shared/constants/search";

/** The template's top bar search: one box that searches whichever page you're on. Pages without search show nothing. */
export default function TopSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const cfg = searchFor(pathname);

  const urlQ = (cfg ? params.get(cfg.param) : null) ?? "";
  const rawBy = cfg?.by ? params.get(cfg.by.param) : null;
  const urlBy = cfg?.by ? (cfg.by.options.some((o) => o.id === rawBy) ? (rawBy as string) : cfg.by.fallback) : "";

  // Follow the URL when it changes from outside (page change, back button) without fighting the user's typing.
  const sig = `${pathname}|${urlQ}|${urlBy}`;
  const [seen, setSeen] = useState(sig);
  const [q, setQ] = useState(urlQ);
  const [by, setBy] = useState(urlBy);
  if (seen !== sig) {
    setSeen(sig);
    setQ(urlQ);
    setBy(urlBy);
  }

  if (!cfg) return null;

  const go = (nextQ: string, nextBy: string) => {
    const p = new URLSearchParams(params.toString());
    const value = nextQ.trim();
    if (value) p.set(cfg.param, value);
    else p.delete(cfg.param);
    if (cfg.by) {
      if (value && nextBy !== cfg.by.fallback) p.set(cfg.by.param, nextBy);
      else p.delete(cfg.by.param);
    }
    p.delete("page");
    const s = p.toString();
    router.replace(s ? `${pathname}?${s}` : pathname);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    go(q, by);
  };
  const placeholder = cfg.by?.options.find((o) => o.id === by)?.placeholder ?? cfg.placeholder;

  return (
    <form role="search" onSubmit={submit} className="flex min-w-0 flex-1 items-center gap-2 sm:max-w-[520px]">
      {cfg.by ? (
        <>
          <label htmlFor="top-search-by" className="sr-only">
            Search by
          </label>
          <select
            id="top-search-by"
            value={by}
            onChange={(e) => {
              setBy(e.target.value);
              if (q.trim()) go(q, e.target.value);
            }}
            className="fy-focus h-11 flex-none rounded-full border-0 bg-card px-3 text-[14px] font-medium text-foreground sm:h-12 sm:px-4"
          >
            {cfg.by.options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </>
      ) : null}
      <div className="relative min-w-0 flex-1">
        <label htmlFor="top-search" className="sr-only">
          {placeholder}
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground" aria-hidden="true" />
        <input
          id="top-search"
          type="search"
          autoComplete="off"
          value={q}
          maxLength={cfg.maxLength}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          className="fy-focus h-11 w-full rounded-full border-0 bg-card pl-11 pr-10 text-[15px] text-foreground outline-none placeholder:text-[var(--fy-faint)] sm:h-12 sm:pl-12 [&::-webkit-search-cancel-button]:hidden"
        />
        {q ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQ("");
              go("", by);
            }}
            className="fy-focus absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </form>
  );
}