// hm:shell-v1
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import { searchFor } from "@/features/shared/constants/search";

/** The template's top bar search: one box that searches whichever page you're on. Pages without search show nothing. */
export default function TopSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const cfg = searchFor(pathname);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  // Phones only: false = field dropdown + search icon, true = full-width input.
  const [open, setOpen] = useState(false);

  // Billing and Payments keep one URL parameter per field; the other pages use one parameter plus a "by" switch.
  const fieldHit = cfg?.fields?.find((f) => params.get(f.param));
  const rawBy = cfg?.by ? params.get(cfg.by.param) : null;
  const urlQ = (cfg?.fields ? (fieldHit ? params.get(fieldHit.param) : null) : cfg ? params.get(cfg.param) : null) ?? "";
  const urlBy = cfg?.fields
    ? (fieldHit ?? cfg.fields[0]).param
    : cfg?.by
      ? cfg.by.options.some((o) => o.id === rawBy)
        ? (rawBy as string)
        : cfg.by.fallback
      : "";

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

  useEffect(() => {
    if (open) mobileRef.current?.focus();
  }, [open]);

  if (!cfg) return null;

  const byOptions = cfg.fields ? cfg.fields.map((f) => ({ id: f.param, label: f.label, placeholder: f.placeholder })) : cfg.by?.options;
  // Only pages with a "search by" switch need the phone-sized collapse; the rest keep the plain box.
  const collapsible = Boolean(byOptions);

  const go = (nextQ: string, nextBy: string) => {
    const p = new URLSearchParams(params.toString());
    const value = nextQ.trim();
    if (cfg.fields) {
      for (const f of cfg.fields) p.delete(f.param);
      if (value) p.set(nextBy, value);
    } else {
      if (value) p.set(cfg.param, value);
      else p.delete(cfg.param);
      if (cfg.by) {
        if (value && nextBy !== cfg.by.fallback) p.set(cfg.by.param, nextBy);
        else p.delete(cfg.by.param);
      }
    }
    p.delete("page");
    const s = p.toString();
    router.replace(s ? `${pathname}?${s}` : pathname);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    go(q, by);
    setOpen(false);
  };
  const placeholder = byOptions?.find((o) => o.id === by)?.placeholder ?? cfg.placeholder;

  const onField = (v: string, focus: () => void) => {
    setBy(v);
    if (q.trim()) go(q, v);
    focus();
  };

  const ring = "has-[input:focus-visible]:shadow-[0_0_0_3px_var(--card),0_0_0_5px_var(--fy-600)]";

  return (
    <form role="search" onSubmit={submit} className="flex min-w-0 flex-1 sm:max-w-[520px]">
      {/* Tablet and up (and pages without a "search by" switch): the original box. */}
      <div className={`${collapsible ? "hidden sm:flex" : "flex"} h-11 min-w-0 flex-1 items-center gap-1 rounded-full bg-card p-1 ${ring} sm:h-12`}>
        {byOptions ? (
          <>
            <Dropdown
              variant="inline"
              label="Search by"
              heading="Search by"
              value={by}
              onChange={(v) => onField(v, () => inputRef.current?.focus())}
              options={byOptions.map((o) => ({ value: o.id, label: o.label }))}
              className="flex-none"
            />
            <span aria-hidden="true" className="h-5 w-px flex-none bg-border" />
          </>
        ) : null}
        <div className="relative h-full min-w-0 flex-1">
          <label htmlFor="top-search" className="sr-only">
            {placeholder}
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            id="top-search"
            type="search"
            autoComplete="off"
            value={q}
            maxLength={cfg.maxLength}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="h-full w-full rounded-full border-0 bg-transparent pl-10 pr-9 text-[15px] text-foreground outline-none placeholder:text-[var(--fy-faint)] [&::-webkit-search-cancel-button]:hidden"
          />
          {q ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQ("");
                go("", by);
              }}
              className="fy-focus absolute right-0.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Phones with a "search by" switch: dropdown + search icon, which opens a full-width input. */}
      {collapsible ? (
        <div className={`flex h-11 min-w-0 flex-1 items-center gap-1 rounded-full bg-card p-1 ${ring} sm:hidden`}>
          {open ? (
            <>
              <Search className="ml-3 h-5 w-5 flex-none text-foreground" aria-hidden="true" />
              <label htmlFor="top-search-m" className="sr-only">
                {placeholder}
              </label>
              <input
                ref={mobileRef}
                id="top-search-m"
                type="search"
                autoComplete="off"
                value={q}
                maxLength={cfg.maxLength}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                }}
                placeholder={placeholder}
                className="h-full min-w-0 flex-1 border-0 bg-transparent px-2 text-[15px] text-foreground outline-none placeholder:text-[var(--fy-faint)] [&::-webkit-search-cancel-button]:hidden"
              />
              <button type="button" aria-label="Close search" onClick={() => setOpen(false)} className="fy-focus grid h-9 w-9 flex-none place-items-center rounded-full text-muted-foreground hover:bg-muted">
                <X className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Dropdown
                variant="inline"
                label="Search by"
                heading="Search by"
                value={by}
                onChange={(v) => onField(v, () => setOpen(true))}
                options={byOptions!.map((o) => ({ value: o.id, label: o.label }))}
                className="min-w-0 flex-none"
              />
              {q ? (
                <div className="flex min-w-0 flex-1 items-center">
                  <button type="button" onClick={() => setOpen(true)} aria-label={`Edit search: ${q}`} className="fy-focus h-9 min-w-0 flex-1 truncate rounded-full px-2 text-left text-[14.5px] text-foreground">
                    {q}
                  </button>
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQ("");
                      go("", by);
                    }}
                    className="fy-focus grid h-8 w-8 flex-none place-items-center rounded-full text-muted-foreground hover:bg-muted"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <span aria-hidden="true" className="flex-1" />
              )}
              <button type="button" aria-label="Open search" onClick={() => setOpen(true)} className="fy-focus grid h-9 w-9 flex-none place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-[var(--fy-soft)]">
                <Search className="h-[18px] w-[18px]" />
              </button>
            </>
          )}
        </div>
      ) : null}
    </form>
  );
}