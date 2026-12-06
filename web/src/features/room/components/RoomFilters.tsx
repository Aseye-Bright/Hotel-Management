"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { BedDouble, SlidersHorizontal } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import Seg from "@/features/shared/components/ui/Seg";
import { ROOMS_PATH, ROOM_STATUSES, ROOM_TYPES, STATUS_LABEL, TYPE_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { RoomFilters as Filters } from "../types";

const ALL = "__all";

function Group<T extends string>({ id, label, all, options, value, onPick }: { id: string; label: string; all: string; options: { id: T; label: string }[]; value?: T; onPick: (v?: T) => void }) {
  const opts: { id: T | typeof ALL; label: string }[] = [{ id: ALL, label: all }, ...options];
  return <Seg id={id} label={label} options={opts} value={value ?? ALL} onChange={(v) => onPick(v === ALL ? undefined : (v as T))} />;
}

/** Room-number search lives in the top bar (TopSearch); this holds the type and status filters. */
export default function RoomFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<Filters>) => start(() => router.replace(`${ROOMS_PATH}${toQuery({ ...filters, page: 1, ...next })}`));

  const typeOpts = ROOM_TYPES.map((t) => ({ id: t, label: TYPE_LABEL[t] }));
  const statusOpts = ROOM_STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] }));

  return (
    <div className={`mb-4 transition-opacity ${pending ? "opacity-70" : ""}`}>
      {/* Phones: the same Dropdown the dashboard uses, two equal halves of one row. */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        <div className="min-w-0 [&>*]:w-full [&_button]:w-full">
          <Dropdown
            label="Room type"
            heading="Room type"
            icon={BedDouble}
            value={filters.type ?? ALL}
            onChange={(v) => go({ type: v === ALL ? undefined : (v as Filters["type"]) })}
            options={[{ value: ALL, label: "All types" }, ...typeOpts.map((o) => ({ value: o.id, label: o.label }))]}
          />
        </div>
        <div className="min-w-0 [&>*]:w-full [&_button]:w-full">
          <Dropdown
            label="Room status"
            heading="Room status"
            icon={SlidersHorizontal}
            value={filters.status ?? ALL}
            onChange={(v) => go({ status: v === ALL ? undefined : (v as Filters["status"]) })}
            options={[{ value: ALL, label: "Any status" }, ...statusOpts.map((o) => ({ value: o.id, label: o.label }))]}
          />
        </div>
      </div>
      <div className="hidden md:flex md:flex-wrap md:gap-x-5 md:gap-y-2.5">
        <Group id="room-type" label="Room type" all="All types" options={typeOpts} value={filters.type} onPick={(type) => go({ type })} />
        <Group id="room-status" label="Room status" all="Any status" options={statusOpts} value={filters.status} onPick={(status) => go({ status })} />
      </div>
    </div>
  );
}