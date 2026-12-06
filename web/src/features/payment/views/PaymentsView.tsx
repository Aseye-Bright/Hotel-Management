// hm:pay-v1
import Link from "next/link";
import Card from "@/features/shared/components/ui/Card";
import ListFilters from "@/features/shared/components/ui/ListFilters";
import { EmptyList, LoadError } from "@/features/shared/components/ui/ListStates";
import PageLinks from "@/features/shared/components/ui/PageLinks";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { formatAmount } from "@/features/shared/lib/money";
import { buildQuery, type Search } from "@/features/shared/lib/search";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchPayments } from "../api/queries";
import PaymentActions from "../components/PaymentActions";
import PaymentStatusBadge from "../components/PaymentStatusBadge";
import { PAY_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { parseFilters } from "../lib/filters";

export default async function PaymentsView({ searchParams }: { searchParams: Promise<Search> }) {
  const f = parseFilters(await searchParams);
  const res = await fetchPayments(f);
  if (!res.ok) return <LoadError message={res.message} href={PAY_PATH} back="Back to payments" />;

  const items = res.data.content ?? [];
  const count = res.data.totalElements ?? 0;
  const filtered = Boolean(f.status || f.code || f.txn || f.reservation);

  return (
    <>
      <ViewHead id="hm-h-payments" title="Payments" sub={`${count} ${count === 1 ? "payment" : "payments"}${filtered ? " match your filters" : " in total"}.`}>
        {null}
      </ViewHead>
      <ListFilters
        path={PAY_PATH}
        label="Payment status"
        statuses={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
        status={f.status}
        reservation={f.reservation}
        fields={[
          { name: "code", label: "Booking code", value: f.code },
          { name: "txn", label: "Transaction ID", value: f.txn },
        ]}
      />
      {items.length === 0 ? (
        <EmptyList title={filtered ? "No payments match those filters." : "No payments yet."} hint={filtered ? "Try another status or search." : "Deposits guests submit online show up here."} />
      ) : (
        <Card label="Payments">
          <ul className="divide-y divide-border">
            {items.map((p) => (
              <li key={p.id} className="grid grid-cols-1 gap-3 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-5">
                <Link href={`${PAY_PATH}/${p.id}`} className="fy-focus -m-1 min-w-0 rounded-xl p-1 hover:bg-muted/60">
                  <p className="truncate font-medium">{p.guestName || "Guest"}</p>
                  <p className="truncate text-[13px] text-muted-foreground">
                    {p.bookingCode ? `${p.bookingCode}, ` : ""}
                    {fmtDateTime(p.createdAt)}
                  </p>
                </Link>
                <div className="min-w-0 text-[13.5px] text-muted-foreground">
                  <p className="truncate">Transaction {p.transactionId}</p>
                  <p className="truncate">Sent from {p.senderNumber}</p>
                </div>
                <div className="flex flex-col gap-3 md:items-end md:gap-2.5">
                  <div className="flex w-full items-center justify-between gap-2.5 md:w-auto md:justify-start">
                    <PaymentStatusBadge status={p.status} />
                    <span className="text-[15px] font-semibold">{formatAmount(p.amount)}</span>
                  </div>
                  <PaymentActions payment={p} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <PageLinks page={res.data.pageNumber ?? f.page} total={res.data.totalPages ?? 1} href={(page) => `${PAY_PATH}${buildQuery({ ...f, page })}`} />
    </>
  );
}
