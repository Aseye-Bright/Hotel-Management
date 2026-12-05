import { PAY_LABEL, PAY_TONE } from "../lib/constants";
import type { PayStatus } from "../types";

export default function PayStatusBadge({ status }: { status?: PayStatus }) {
  if (!status) return null;
  return <span className={`inline-block rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${PAY_TONE[status]}`}>{PAY_LABEL[status]}</span>;
}