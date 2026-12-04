"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { forgotPasswordAction } from "../api/actions";
import type { FormState } from "../types";

const initial: FormState = {};

export default function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(forgotPasswordAction, initial);

  if (state.ok) {
    return (
      <FormAlert tone="success">
        If an account exists for <strong>{state.values?.email}</strong>, a reset link is on its way. It may take a minute
        to arrive.
      </FormAlert>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      {state.error ? <FormAlert tone="error">{state.error}</FormAlert> : null}
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />
      <Button type="submit" loading={pending} className="mt-1">
        Send reset link
      </Button>
    </form>
  );
}
