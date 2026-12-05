// hm:pay-v1
import Link from "next/link";
import Card from "@/features/shared/components/ui/Card";
import ListFilters from "@/features/shared/components/ui/ListFilters";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fmtDay } from "@/features/shared/lib/format";
import { formatAmount } from "@/features/shared/lib/money";
import { buildQuery, type Search } from "@/features/shared/lib/search";
import { fetchInvoices } from "../api/queries";
import InvoiceStatusBadge from "../components/InvoiceStatusBadge";
import PayInvoice from "../components/PayInvoice";
import { BILL_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { parseFilters } from "../lib/filters";

export default async function InvoicesView({ searchParams }: { searchParams: Promise<Search> }) {
  const f = parseFilters(await searchParams);
  const res = await fetchInvoices(f);
  if (!res.ok) return <LoadError message={res.message} href={BILL_PATH} back="Back to billing" />;

  const items = res.data.content ?? [];
  const count = res.data.totalElements ?? 0;
  const filtered = Boolean(f.status || f.number || f.guest || f.reservation);

  return (
    <>
      <ViewHead id="hm-h-billing" title="Billing" sub={`${count} ${count === 1 ? "invoice" : "invoices"}${filtered ? " match your filters" : " in total"}.`}>
        {null}
      </ViewHead>
      <ListFilters
        path={BILL_PATH}
        label="Invoice status"
        statuses={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
        status={f.status}
        reservation={f.reservation}
        fields={[
          { name: "number", label: "Invoice number", value: f.number },
          { name: "guest", label: "Guest name", value: f.guest },
        ]}
      />
      {items.length === 0 ? (
        <EmptyList title={filtered ? "No invoices match those filters." : "No invoices yet."} hint={filtered ? "Try another status or search." : "Invoices for stays show up here."} />
      ) : (
        <Card label="Invoices">
          <ul className="divide-y divide-border">
            {items.map((i) => (
              <li key={i.id} className="grid gap-3 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-5">
                <Link href={`${BILL_PATH}/${i.id}`} className="fy-focus -m-1 min-w-0 rounded-xl p-1 hover:bg-muted/60">
                  <p className="truncate font-medium">{i.guestName || "Guest"}</p>
                  <p className="truncate text-[13px] text-muted-foreground">{i.invoiceNumber}</p>
                </Link>
                <div className="text-[13.5px] text-muted-foreground">
                  <p>
                    Room {i.roomNumber}, {fmtDay(i.checkInDate)} to {fmtDay(i.checkOutDate)}
                  </p>
                  <p>
                    Total {formatAmount(i.totalAmount)}, balance {formatAmount(i.balanceDue)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2.5 md:justify-end">
                  <InvoiceStatusBadge status={i.status} />
                  <PayInvoice invoice={i} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <PageLinks page={res.data.pageNumber ?? f.page} total={res.data.totalPages ?? 1} href={(page) => `${BILL_PATH}${buildQuery({ ...f, page })}`} />
    </>
  );
}
