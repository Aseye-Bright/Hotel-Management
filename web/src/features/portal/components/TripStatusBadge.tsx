import { TRIP_LABEL, TRIP_TONE } from "../lib/constants";
import type { TripStatus } from "../types";

export default function TripStatusBadge({ status }: { status?: TripStatus }) {
  if (!status) return null;
  return <span className={`inline-block rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${TRIP_TONE[status]}`}>{TRIP_LABEL[status]}</span>;
}