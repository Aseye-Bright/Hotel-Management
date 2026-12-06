"use client";
// hm:pay-v1

import { useActionState, useEffect, useState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import { formatAmount } from "@/features/shared/lib/money";
import { payInvoice } from "../api/actions";
import { METHODS, METHOD_LABEL } from "../lib/constants";
import type { Invoice, PayMethod } from "../types";

function PayDialog({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  const [state, action, pending] = useActionState(payInvoice.bind(null, invoice.id ?? ""), null);
  const [method, setMethod] = useState<PayMethod>("CASH");

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title="Mark invoice as paid" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <p className="text-[15px] text-muted-foreground">
          Invoice {invoice.invoiceNumber} for {invoice.guestName}. Collect the balance of <b className="font-semibold text-foreground">{formatAmount(invoice.balanceDue)}</b> first.
        </p>
        <Dropdown
          label="Payment method"
          showLabel
          variant="field"
          name="paymentMethod"
          value={method}
          onChange={(v) => setMethod(v as PayMethod)}
          options={METHODS.map((m) => ({ value: m, label: METHOD_LABEL[m] }))}
        />
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Back
          </Button>
          <Button type="submit" loading={pending}>
            Mark as paid
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default function PayInvoice({ invoice }: { invoice: Invoice }) {
  const [open, setOpen] = useState(false);
  if (!invoice.id || invoice.status !== "UNPAID") return null;
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)} className="fy-primary fy-focus h-9 whitespace-nowrap rounded-full px-4 text-sm font-medium">
        Mark paid
      </button>
      {open ? <PayDialog invoice={invoice} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}
