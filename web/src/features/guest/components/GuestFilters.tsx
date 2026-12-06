"use client";

import type { GuestFilters as Filters } from "../types";

/** Guest search lives in the top bar (TopSearch). This only tells screen readers what the list is narrowed to. */
export default function GuestFilters({ filters }: { filters: Filters }) {
  return filters.q ? (
    <p className="sr-only" aria-live="polite">
      Showing guests matching {filters.q}
    </p>
  ) : null;
}