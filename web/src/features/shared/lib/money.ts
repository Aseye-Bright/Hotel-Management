// hm:pay-v1
import { CURRENCY } from "@/features/shared/constants/currency";

const exact = new Intl.NumberFormat("en-GH", { style: "currency", currency: CURRENCY, minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** To the pesewa, for amounts staff must match against a MoMo message or a bill. */
export const formatAmount = (n = 0) => exact.format(n);
