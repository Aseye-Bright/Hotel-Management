"use client";
// hm:pay-v1

import { useActionState, useEffect, useState } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import { formatAmount } from "@/features/shared/lib/money";
import { runPaymentAction } from "../api/actions";
import type { PayAction, Payment } from "../types";

const COPY: Record<PayAction, { open: string; title: string; text: string; submit: string; field?: string }> = {
  confirm: { open: "Confirm", title: "Confirm this payment?", text: "Check the MoMo app first. The booking becomes confirmed.", submit: "Confirm payment" },
  reject: { open: "Reject", title: "Reject this payment?", text: "The guest sees your reason and gets a fresh hold to try again.", submit: "Reject payment", field: "Reason" },
  refund: { open: "Mark refunded", title: "Mark as refunded", text: "Send the money by MoMo first, then record its reference here.", submit: "Save refund", field: "Refund MoMo reference" },
};

function ActionDialog({ p, kind, onClose }: { p: Payment; kind: PayAction; onClose: () => void }) {
  const [state, action, pending] = useActionState(runPaymentAction.bind(null, p.id ?? "", kind), null);
  const [note, setNote] = useState("");
  const c = COPY[kind];

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title={c.title} onClose={onClose}>
      <form action={action} className="grid gap-4">
        <p className="text-[15px] text-muted-foreground">
          <b className="font-semibold text-foreground">{formatAmount(p.amount)}</b> from {p.guestName ?? "the guest"} ({p.senderNumber}), transaction {p.transactionId}. {c.text}
        </p>
        {c.field ? (
          <label className="grid gap-1.5 text-[13.5px] font-medium text-muted-foreground">
            {c.field}
            <input name="note" required maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} className="fy-focus h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] text-foreground" />
          </label>
        ) : null}
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Back
          </Button>
          <Button type="submit" loading={pending} className={kind === "reject" ? "!bg-[var(--fy-rose)] !bg-none" : ""}>
            {c.submit}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default function PaymentActions({ payment }: { payment: Payment }) {
  const [kind, setKind] = useState<PayAction | null>(null);
  const kinds: PayAction[] = payment.status === "SUBMITTED" ? ["confirm", "reject"] : payment.status === "REFUND_DUE" ? ["refund"] : [];
  if (!payment.id || kinds.length === 0) return null;

  return (
    <div className="flex w-full gap-2 md:w-auto md:flex-wrap">
      {kinds.map((k) => (
        <button key={k} type="button" onClick={() => setKind(k)} className={`fy-focus h-10 min-w-0 flex-1 whitespace-nowrap rounded-full px-4 text-sm font-medium md:h-9 md:flex-none ${k === "reject" ? "fy-ghost" : "fy-primary"}`}>
          {COPY[k].open}
        </button>
      ))}
      {kind ? <ActionDialog p={payment} kind={kind} onClose={() => setKind(null)} /> : null}
    </div>
  );
}
