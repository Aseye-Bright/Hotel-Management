"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GUESTS_PATH } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { GuestFilters } from "../types";

export default function Pagination({ filters, pageNumber, totalPages }: { filters: GuestFilters; pageNumber: number; totalPages: number }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  if (totalPages <= 1) return null;

  const to = (page: number) => start(() => router.push(`${GUESTS_PATH}${toQuery({ ...filters, page })}`));
  const btn = "fy-focus grid h-10 w-10 place-items-center rounded-full bg-card shadow-[inset_0_0_0_1.5px_var(--border)] hover:bg-[var(--fy-soft)] disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <nav aria-label="Pages" className={`mt-5 flex items-center justify-center gap-3 ${pending ? "opacity-70" : ""}`}>
      <button type="button" className={btn} disabled={pageNumber <= 1} onClick={() => to(pageNumber - 1)} aria-label="Previous page">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Page <b className="font-semibold text-foreground">{pageNumber}</b> of {totalPages}
      </p>
      <button type="button" className={btn} disabled={pageNumber >= totalPages} onClick={() => to(pageNumber + 1)} aria-label="Next page">
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  );
}