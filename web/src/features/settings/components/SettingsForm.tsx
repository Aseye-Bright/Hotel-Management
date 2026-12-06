"use client";

import { useActionState, useId } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import TextField from "@/features/shared/components/ui/TextField";
import { saveSettings } from "../api/actions";
import { NETWORK_OPTIONS } from "../lib/constants";
import type { Settings } from "../types";

export default function SettingsForm({ settings }: { settings: Settings }) {
  const [state, action, pending] = useActionState(saveSettings, null);
  const uid = useId();
  const v = state?.values;
  const err = state?.errors ?? {};
  const num = (n?: number) => (n === undefined ? "" : String(n));

  return (
    <form action={action} className="grid gap-7">
      {state && !state.ok && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <section aria-labelledby={`${uid}-momo`} className="grid gap-4">
        <div>
          <h2 id={`${uid}-momo`} className="text-[18px] font-medium tracking-[-0.02em]">
            Mobile money
          </h2>
          <p className="mt-1 text-[14px] text-muted-foreground">The account guests send their deposit to.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Dropdown label="Network" showLabel variant="field" name="momoNetwork" defaultValue={v?.momoNetwork || settings.momoNetwork || "MTN"} options={NETWORK_OPTIONS} error={err.momoNetwork} />
          <TextField label="MoMo number" name="momoNumber" type="tel" inputMode="tel" autoComplete="off" required defaultValue={v?.momoNumber ?? settings.momoNumber ?? ""} error={err.momoNumber} />
        </div>
        <TextField label="Account name" name="momoAccountName" autoComplete="off" required defaultValue={v?.momoAccountName ?? settings.momoAccountName ?? ""} error={err.momoAccountName} />
      </section>

      <section aria-labelledby={`${uid}-rules`} className="grid gap-4">
        <div>
          <h2 id={`${uid}-rules`} className="text-[18px] font-medium tracking-[-0.02em]">
            Booking rules
          </h2>
          <p className="mt-1 text-[14px] text-muted-foreground">The deposit guests pay, how long a booking is held for it, and the free cancellation window.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Deposit (%)" name="depositPercent" type="number" inputMode="numeric" min={0} max={100} step={1} required defaultValue={v?.depositPercent ?? num(settings.depositPercent)} error={err.depositPercent} />
          <TextField label="Hold time (minutes)" name="holdMinutes" type="number" inputMode="numeric" min={1} step={1} required defaultValue={v?.holdMinutes ?? num(settings.holdMinutes)} error={err.holdMinutes} />
          <TextField label="Free cancellation (hours)" name="freeCancellationHours" type="number" inputMode="numeric" min={0} step={1} required defaultValue={v?.freeCancellationHours ?? num(settings.freeCancellationHours)} error={err.freeCancellationHours} />
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <div className="w-full sm:w-auto sm:min-w-[200px]">
          <Button type="submit" loading={pending}>
            Save settings
          </Button>
        </div>
        {state?.ok && state.message ? (
          <p role="status" className="text-[14px] font-medium text-[var(--fy-600)]">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}