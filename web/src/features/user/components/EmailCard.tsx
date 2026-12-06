"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { requestEmailChange } from "../api/email-actions";
import type { EmailState } from "../types/email";

export default function EmailCard({ hasPassword, email }: { hasPassword: boolean; email?: string }) {
  const [state, action, pending] = useActionState<EmailState, FormData>(requestEmailChange, null);
  const err = state?.errors ?? {};

  return (
    <Card label="Email address">
      <CardTitle>Email address</CardTitle>
      {hasPassword ? (
        <form action={action} className="mt-3 grid gap-4">
          <p className="text-[14.5px] text-muted-foreground">
            {email ? `Your email is ${email}. ` : ""}To change it, enter the new address and your password. We send a link to the new address, and the change happens when you open it.
          </p>
          {state && !state.ok && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
          {state?.ok && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="New email" name="newEmail" type="email" autoComplete="email" required defaultValue={state?.values?.newEmail ?? ""} error={err.newEmail} />
            <TextField label="Your password" name="currentPassword" type="password" autoComplete="current-password" required error={err.currentPassword} />
          </div>
          <div className="sm:max-w-[240px]">
            <Button type="submit" loading={pending}>
              Change email
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-2 text-[14.5px] text-muted-foreground">
          {email ? `Your email is ${email}. ` : ""}This account has no password yet. Set one in the Password section below, and then you can change your email here.
        </p>
      )}
    </Card>
  );
}