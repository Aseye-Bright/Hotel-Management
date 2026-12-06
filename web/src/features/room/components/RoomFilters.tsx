"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Seg from "@/features/shared/components/ui/Seg";
import { ROOMS_PATH, ROOM_STATUSES, ROOM_TYPES, STATUS_LABEL, TYPE_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { RoomFilters as Filters } from "../types";

const ALL = "__all";

function Group<T extends string>({ id, label, all, options, value, onPick }: { id: string; label: string; all: string; options: { id: T; label: string }[]; value?: T; onPick: (v?: T) => void }) {
  const opts: { id: T | typeof ALL; label: string }[] = [{ id: ALL, label: all }, ...options];
  return <Seg id={id} label={label} options={opts} value={value ?? ALL} onChange={(v) => onPick(v === ALL ? undefined : (v as T))} />;
}

/** Room-number search lives in the top bar (TopSearch); this holds the type and status bars. */
export default function RoomFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<Filters>) => start(() => router.replace(`${ROOMS_PATH}${toQuery({ ...filters, page: 1, ...next })}`));

  return (
    <div className={`mb-4 flex flex-wrap gap-x-5 gap-y-2.5 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <Group id="room-type" label="Room type" all="All types" options={ROOM_TYPES.map((t) => ({ id: t, label: TYPE_LABEL[t] }))} value={filters.type} onPick={(type) => go({ type })} />
      <Group id="room-status" label="Room status" all="Any status" options={ROOM_STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] }))} value={filters.status} onPick={(status) => go({ status })} />
    </div>
  );
}