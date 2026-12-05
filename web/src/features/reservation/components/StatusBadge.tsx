import { STATUS_LABEL, STATUS_TONE } from "../lib/constants";
import type { ResStatus } from "../types";

export default function StatusBadge({ status }: { status?: ResStatus }) {
  if (!status) return null;
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${STATUS_TONE[status]}`}>{STATUS_LABEL[status]}</span>;
}