import { requireAdmin } from "@/features/auth/lib/guard";
import Card from "@/features/shared/components/ui/Card";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { ROLE_LABEL } from "@/features/shared/constants/nav";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchStaff } from "../api/queries";
import InviteStaffButton from "../components/InviteStaffButton";
import StaffRowActions from "../components/StaffRowActions";
import { STAFF_PATH } from "../lib/constants";
import { staffName } from "../lib/name";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function StaffView({ searchParams }: { searchParams: SearchParams }) {
  const me = await requireAdmin();
  const sp = await searchParams;
  const raw = Array.isArray(sp.page) ? sp.page[0] : sp.page;
  const page = Math.max(1, Number.parseInt(raw ?? "1", 10) || 1);

  const res = await fetchStaff(page);
  if (!res.ok) return <LoadError message={res.message} href={STAFF_PATH} back="Back to staff" />;

  const items = res.data.content ?? [];
  const count = res.data.totalElements ?? 0;
  const myEmail = me.email?.toLowerCase();

  return (
    <>
      <ViewHead id="hm-h-staff" title="Staff" sub={`${count} ${count === 1 ? "person has" : "people have"} access to the dashboard.`}>
        <InviteStaffButton />
      </ViewHead>
      {items.length === 0 ? (
        <EmptyList title="No staff yet." hint="Invite a receptionist or another administrator to get started." />
      ) : (
        <Card label="Staff">
          <ul className="divide-y divide-border">
            {items.map((m) => {
              const isSelf = Boolean((me.id && m.id === me.id) || (myEmail && m.email?.toLowerCase() === myEmail));
              return (
                <li key={m.id} className="grid gap-3 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] md:items-center md:gap-5">
                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {staffName(m)}
                      {isSelf ? <span className="ml-2 text-[12.5px] font-normal text-muted-foreground">(you)</span> : null}
                    </p>
                    <p className="truncate text-[13px] text-muted-foreground">{m.email}</p>
                  </div>
                  <div className="min-w-0 text-[13.5px] text-muted-foreground">
                    <p className="font-medium text-foreground">{m.role ? ROLE_LABEL[m.role] : "No role"}</p>
                    <p className="truncate">
                      {m.hasPassword ? "Active" : "Invite pending"}
                      {m.createdAt ? `, added ${fmtDateTime(m.createdAt)}` : ""}
                    </p>
                  </div>
                  {isSelf ? <div /> : <StaffRowActions member={m} />}
                </li>
              );
            })}
          </ul>
        </Card>
      )}
      <PageLinks page={res.data.pageNumber ?? page} total={res.data.totalPages ?? 1} href={(p) => (p > 1 ? `${STAFF_PATH}?page=${p}` : STAFF_PATH)} />
    </>
  );
}