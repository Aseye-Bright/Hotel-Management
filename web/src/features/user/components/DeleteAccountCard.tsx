"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { deleteAccount, requestDeleteCode } from "../api/actions";

export default function DeleteAccountCard({ hasPassword }: { hasPassword: boolean }) {
  const [sent, sendCode, sending] = useActionState(requestDeleteCode, null);
  const [state, action, pending] = useActionState(deleteAccount, null);
  const err = state?.errors ?? {};

  return (
    <Card label="Delete account">
      <CardTitle>Delete my account</CardTitle>
      <div className="mt-3 grid gap-5">
        <p className="text-[14.5px] text-muted-foreground">You will be signed out and will no longer be able to sign in. We email you a code first to confirm it is really you.</p>
        <form action={sendCode} className="grid gap-2">
          <div className="sm:max-w-[240px]">
            <Button type="submit" variant="ghost" loading={sending}>
              Email me a code
            </Button>
          </div>
          {sent?.message ? (
            <p role="status" className={`text-[13.5px] ${sent.ok ? "text-[var(--fy-600)]" : "text-[var(--fy-rose)]"}`}>
              {sent.message}
            </p>
          ) : null}
        </form>
        <form action={action} className="grid gap-4">
          {state && !state.ok && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Code from your email" name="otp" inputMode="numeric" autoComplete="one-time-code" required defaultValue={state?.values?.otp ?? ""} error={err.otp} />
            {hasPassword ? <TextField label="Your password" name="password" type="password" autoComplete="current-password" required error={err.password} /> : null}
          </div>
          <div className="sm:max-w-[240px]">
            <Button type="submit" loading={pending} className="!bg-[var(--fy-rose)] !bg-none">
              Delete my account
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
}