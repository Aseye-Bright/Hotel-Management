import type { RoomStatus, RoomType } from "../types";

export const ROOMS_PATH = "/dashboard/rooms";
export const PAGE_SIZE = 12;

export const ROOM_TYPES: RoomType[] = ["SINGLE", "DOUBLE", "SUITE"];
export const ROOM_STATUSES: RoomStatus[] = ["AVAILABLE", "OCCUPIED", "CLEANING", "MAINTENANCE"];
/** OCCUPIED is set by check-in, so staff can only pick these by hand. */
export const SETTABLE_STATUSES: RoomStatus[] = ["AVAILABLE", "CLEANING", "MAINTENANCE"];

export const TYPE_LABEL: Record<RoomType, string> = { SINGLE: "Single", DOUBLE: "Double", SUITE: "Suite" };
export const STATUS_LABEL: Record<RoomStatus, string> = {
  AVAILABLE: "Available",
  OCCUPIED: "Occupied",
  CLEANING: "Cleaning",
  MAINTENANCE: "Maintenance",
};
export const STATUS_TONE: Record<RoomStatus, string> = {
  AVAILABLE: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
  OCCUPIED: "bg-[var(--fy-950)] text-[#f1f8f3]",
  CLEANING: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  MAINTENANCE: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
};