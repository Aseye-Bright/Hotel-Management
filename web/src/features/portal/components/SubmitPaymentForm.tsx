"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Card from "@/features/shared/components/ui/Card";
import { submitPayment } from "../api/actions";
import type { ActionState } from "../types";

const field = "fy-focus h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3 text-[14.5px] text-foreground";
const label = "mb-1.5 block px-1 text-[12.5px] font-medium text-muted-foreground";

export default function SubmitPaymentForm({ reservationId }: { reservationId: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(submitPayment, null);

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h2 className="text-[18px] font-semibold tracking-[-0.02em]">I have paid</h2>
        <p className="mt-1 text-[13.5px] text-muted-foreground">Enter the details from your MoMo confirmation message. The front desk will check them and confirm your booking.</p>
      </div>
      <form action={action} className="grid gap-4">
        <input type="hidden" name="reservationId" value={reservationId} />
        <div>
          <label htmlFor="pay-txn" className={label}>
            Transaction ID
          </label>
          <input id="pay-txn" name="transactionId" type="text" autoComplete="off" required className={field} />
        </div>
        <div>
          <label htmlFor="pay-sender" className={label}>
            Phone number you paid from
          </label>
          <input id="pay-sender" name="senderNumber" type="tel" inputMode="tel" autoComplete="tel" placeholder="024 000 0000" required className={field} />
        </div>
        {state && !state.ok && state.message ? (
          <p role="alert" className="text-[13.5px] text-[var(--fy-rose)]">
            {state.message}
          </p>
        ) : null}
        <Button type="submit" loading={pending}>
          Submit payment details
        </Button>
      </form>
    </Card>
  );
}