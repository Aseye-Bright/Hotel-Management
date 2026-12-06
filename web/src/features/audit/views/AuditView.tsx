import { requireAdmin } from "@/features/auth/lib/guard";
import Card from "@/features/shared/components/ui/Card";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { buildQuery, type Search } from "@/features/shared/lib/search";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchAudits } from "../api/queries";
import AuditDetails from "../components/AuditDetails";
import AuditFilters from "../components/AuditFilters";
import { AUDIT_PATH, actionLabel, actionTone } from "../lib/constants";
import { parseFilters } from "../lib/filters";

export default async function AuditView({ searchParams }: { searchParams: Promise<Search> }) {
  await requireAdmin();
  const f = parseFilters(await searchParams);
  const res = await fetchAudits(f);
  if (!res.ok) return <LoadError message={res.message} href={AUDIT_PATH} back="Back to the audit log" />;

  const items = res.data.content ?? [];
  const count = res.data.totalElements ?? 0;
  const filtered = Boolean(f.action || f.email || f.name);

  return (
    <>
      <ViewHead id="hm-h-audit" title="Audit log" sub={`${count} ${count === 1 ? "record" : "records"}${filtered ? " match your filters" : " in total"}, newest first.`} />
      <AuditFilters filters={f} />
      {items.length === 0 ? (
        <EmptyList title={filtered ? "No records match those filters." : "Nothing has been recorded yet."} hint={filtered ? "Try another action or search." : "Sign-ins and changes show up here."} />
      ) : (
        <Card label="Audit records">
          <ul className="divide-y divide-border">
            {items.map((a) => {
              const extra = { ...(a.metadata ?? {}), ...(a.userAgent ? { userAgent: a.userAgent } : {}) };
              return (
                <li key={a.id} className="grid gap-1.5 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-5">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{a.fullName || a.email || "Unknown user"}</p>
                    <p className="truncate text-[13px] text-muted-foreground">
                      {a.fullName && a.email ? `${a.email}, ` : ""}
                      {fmtDateTime(a.createdAt)}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${actionTone(a.action)}`}>{actionLabel(a.action)}</span>
                      {a.ipAddress ? <span className="text-[12.5px] text-muted-foreground">{a.ipAddress}</span> : null}
                    </div>
                    {a.description ? <p className="mt-1 text-[13.5px] text-muted-foreground">{a.description}</p> : null}
                    {Object.keys(extra).length > 0 ? (
                      <details className="mt-1.5 text-[12.5px]">
                        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Details</summary>
                        <AuditDetails data={extra} />
                      </details>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
      <PageLinks page={res.data.pageNumber ?? f.page} total={res.data.totalPages ?? 1} href={(page) => `${AUDIT_PATH}${buildQuery({ action: f.action, q: f.email ?? f.name, by: f.email ? "email" : undefined, page })}`} />
    </>
  );
}