/** yyyy-MM-dd to "Fri, 12 Dec 2026". Read as UTC so the day never shifts with the viewer's time zone. */
export function fmtLongDay(iso?: string): string {
  if (!iso) return "-";
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso.slice(0, 10)}T00:00:00Z`),
  );
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;