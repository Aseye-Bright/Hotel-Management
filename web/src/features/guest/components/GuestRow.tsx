"use client";

import Link from "next/link";
import { CalendarDays, Mail, Pencil, Phone, Trash2 } from "lucide-react";
import { ID_TYPE_LABEL } from "../lib/constants";
import { RES_PATH } from "@/features/reservation/lib/constants";
import { toQuery } from "@/features/reservation/lib/filters";
import type { Guest } from "../types";

const initials = (g: Guest) => `${g.firstName?.[0] ?? ""}${g.lastName?.[0] ?? ""}`.toUpperCase() || "?";

export default function GuestRow({ guest, canDelete, onEdit, onDelete }: { guest: Guest; canDelete: boolean; onEdit: () => void; onDelete: () => void }) {
  const name = [guest.firstName, guest.lastName].filter(Boolean).join(" ");
  const icon = "fy-focus grid h-10 w-10 flex-none place-items-center rounded-full bg-muted text-muted-foreground";
  return (
    <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0 sm:gap-4">
      <span aria-hidden="true" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[var(--fy-soft)] text-[14px] font-semibold text-[var(--fy-text)]">
        {initials(guest)}
      </span>
      <div className="grid min-w-0 flex-1 gap-0.5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-4">
        <div className="min-w-0">
          <p className="truncate font-medium">{name || "Unnamed guest"}</p>
          <p className="truncate text-[13px] text-muted-foreground">
            {guest.idType ? ID_TYPE_LABEL[guest.idType] : "ID"} · {guest.idNumber}
          </p>
        </div>
        <p className="flex min-w-0 items-center gap-1.5 text-[13.5px] text-muted-foreground">
          <Phone className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
          <span className="truncate">{guest.phone}</span>
        </p>
        <p className="flex min-w-0 items-center gap-1.5 text-[13.5px] text-muted-foreground">
          <Mail className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
          <span className="truncate">{guest.email || "No email"}</span>
        </p>
      </div>
      <div className="flex flex-none gap-1.5">
        {guest.id ? (
          <Link
            href={`${RES_PATH}${toQuery({ guestId: guest.id })}`}
            aria-label={`View reservations for ${name || "this guest"}`}
            title="View reservations"
            className={`${icon} hover:bg-[var(--fy-soft)] hover:text-foreground`}
          >
            <CalendarDays className="h-[17px] w-[17px]" aria-hidden="true" />
          </Link>
        ) : null}
        <button type="button" onClick={onEdit} aria-label={`Edit ${name}`} className={`${icon} hover:bg-[var(--fy-soft)] hover:text-foreground`}>
          <Pencil className="h-[17px] w-[17px]" />
        </button>
        {canDelete ? (
          <button type="button" onClick={onDelete} aria-label={`Delete ${name}`} className={`${icon} hover:bg-[var(--fy-rose-bg)] hover:text-[var(--fy-rose)]`}>
            <Trash2 className="h-[17px] w-[17px]" />
          </button>
        ) : null}
      </div>
    </li>
  );
}