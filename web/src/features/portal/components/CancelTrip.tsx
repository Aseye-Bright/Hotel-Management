"use client";

import { useState, useTransition } from "react";
import Button from "@/features/shared/components/ui/Button";
import Modal from "@/features/shared/components/ui/Modal";
import { cancelTrip } from "../api/actions";

export default function CancelTrip({ id, hasDeposit }: { id: string; hasDeposit: boolean }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();

  const close = () => {
    setOpen(false);
    setError(undefined);
  };
  const run = () => {
    setError(undefined);
    start(async () => {
      const r = await cancelTrip(id);
      if (r?.ok) close();
      else setError(r?.message ?? "We couldn't cancel this reservation.");
    });
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="fy-focus rounded-full px-4 py-2 text-[14px] font-medium text-[var(--fy-rose)] transition-colors hover:bg-[var(--fy-rose-bg)]">
        Cancel reservation
      </button>
      {open ? (
        <Modal title="Cancel this reservation?" onClose={close}>
          <p className="text-[14.5px] text-muted-foreground">
            {hasDeposit
              ? "Your deposit is refunded if you cancel early enough. Otherwise the hotel keeps it. The dates are released either way."
              : "Your held dates will be released and the room goes back on sale."}
          </p>
          {error ? (
            <p role="alert" className="text-[13.5px] text-[var(--fy-rose)]">
              {error}
            </p>
          ) : null}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" className="sm:w-auto" onClick={close}>
              Keep it
            </Button>
            <Button type="button" className="sm:w-auto" loading={pending} onClick={run}>
              Yes, cancel
            </Button>
          </div>
        </Modal>
      ) : null}
    </>
  );
}