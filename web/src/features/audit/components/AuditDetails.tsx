type Props = { data: Record<string, unknown> };

function label(key: string): string {
  const words = key
    .replace(/[_\-.]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function show(v: unknown): string {
  if (v === null || v === undefined || v === "") return "\u2014";
  if (typeof v === "string") {
    if (/^[A-Z][A-Z_]+$/.test(v) && (v.includes("_") || v.length > 4)) {
      const s = v.replace(/_/g, " ").toLowerCase();
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    return v;
  }
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

export default function AuditDetails({ data }: Props) {
  const rows = Object.entries(data);
  if (rows.length === 0) return null;
  return (
    <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 rounded-xl bg-muted p-3 text-[12.5px]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-muted-foreground">{label(k)}</dt>
          <dd className="min-w-0 wrap-break-word font-medium">{show(v)}</dd>
        </div>
      ))}
    </dl>
  );
}