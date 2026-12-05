// hm:pay-v1
export type Search = Record<string, string | string[] | undefined>;

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function one(sp: Search, key: string): string | undefined {
  const v = sp[key];
  const s = (Array.isArray(v) ? v[0] : v)?.trim();
  return s ? s.slice(0, 80) : undefined;
}

export const pageOf = (sp: Search) => Math.max(1, Number.parseInt(one(sp, "page") ?? "1", 10) || 1);

/** { status: "PAID", page: "2" } -> "?status=PAID&page=2" (or ""). Empty values and page 1 are dropped. */
export function buildQuery(values: Record<string, string | number | undefined>): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(values)) {
    if (v === undefined || v === "" || (k === "page" && Number(v) <= 1)) continue;
    p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : "";
}
