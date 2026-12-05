"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { requestPasswordCode, setPassword } from "../api/actions";

export default function PasswordCard({ hasPassword }: { hasPassword: boolean }) {
  const [sent, sendCode, sending] = useActionState(requestPasswordCode, null);
  const [state, action, pending] = useActionState(setPassword, null);
  const err = state?.errors ?? {};

  return (
    <Card label="Password">
      <CardTitle>Password</CardTitle>
      {hasPassword ? (
        <p className="mt-2 text-[14.5px] text-muted-foreground">Your account has a password. To change it, sign out and use Forgot password on the sign-in page.</p>
      ) : (
        <div className="mt-3 grid gap-5">
          <p className="text-[14.5px] text-muted-foreground">This account has no password yet. Ask for a code, then use it to set one.</p>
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
            <TextField label="Code from your email" name="otp" inputMode="numeric" autoComplete="one-time-code" required defaultValue={state?.values?.otp ?? ""} error={err.otp} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="New password" name="password" type="password" autoComplete="new-password" required error={err.password} />
              <TextField label="Confirm password" name="confirm" type="password" autoComplete="new-password" required error={err.confirm} />
            </div>
            <div className="sm:max-w-[240px]">
              <Button type="submit" loading={pending}>
                Save password
              </Button>
            </div>
          </form>
        </div>
      )}
    </Card>
  );
}