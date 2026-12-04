"use client";

import { useActionState } from "react";
import Link from "next/link";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { resetPasswordAction } from "../api/actions";
import type { FormState } from "../types";

const initial: FormState = {};

export default function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, initial);

  if (state.ok) {
    return (
      <div className="grid gap-4">
        <FormAlert tone="success">Your password has been updated.</FormAlert>
        <Link href="/login" className="fy-primary fy-focus inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="token" value={token} />
      {state.error ? <FormAlert tone="error">{state.error}</FormAlert> : null}
      <TextField
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.password}
      />
      <TextField
        label="Confirm new password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />
      <Button type="submit" loading={pending} className="mt-1">
        Update password
      </Button>
    </form>
  );
}
