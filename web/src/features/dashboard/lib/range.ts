// hm:dash-v1
export type RangeId = "7d" | "30d" | "12m";

export type RangePreset = { id: RangeId; label: string; days: number; granularity: "DAY" | "MONTH" };

export const RANGES: RangePreset[] = [
  { id: "7d", label: "7 days", days: 7, granularity: "DAY" },
  { id: "30d", label: "30 days", days: 30, granularity: "DAY" },
  { id: "12m", label: "12 months", days: 365, granularity: "MONTH" },
];

export const DEFAULT_RANGE: RangeId = "30d";

const pad = (n: number) => String(n).padStart(2, "0");
export const localIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Reads ?range= and turns it into the from/to dates the backend wants. Call only after request-time data (cacheComponents). */
export function resolveRange(raw?: string | string[], fallback: RangeId = DEFAULT_RANGE) {
  const id = Array.isArray(raw) ? raw[0] : raw;
  const preset = RANGES.find((r) => r.id === id) ?? RANGES.find((r) => r.id === fallback)!;
  const to = new Date();
  to.setHours(12, 0, 0, 0);
  const from = new Date(to);
  from.setDate(to.getDate() - (preset.days - 1));
  return { preset, from: localIso(from), to: localIso(to) };
}
