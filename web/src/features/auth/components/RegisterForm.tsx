"use client";

import { useActionState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { registerAction } from "../api/actions";
import type { FormState } from "../types";

const initial: FormState = {};

export default function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initial);

  if (state.ok) {
    return (
      <div className="grid justify-items-center gap-3 py-2 text-center">
        <span className="fy-primary grid h-12 w-12 place-items-center rounded-full">
          <MailCheck className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="text-[20px] font-semibold tracking-[-0.03em]">Check your inbox</h2>
        <p className="text-[14px] leading-6 text-muted-foreground">
          We sent a verification link to <strong className="text-foreground">{state.values?.email}</strong>. Confirm your
          email, then sign in.
        </p>
        <Link href="/login" className="fy-ghost fy-focus mt-2 inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium">
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      {state.error ? <FormAlert tone="error">{state.error}</FormAlert> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="First name"
          name="firstName"
          autoComplete="given-name"
          required
          defaultValue={state.values?.firstName}
          error={state.fieldErrors?.firstName}
        />
        <TextField
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          required
          defaultValue={state.values?.lastName}
          error={state.fieldErrors?.lastName}
        />
      </div>
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.password}
      />
      <TextField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />
      <Button type="submit" loading={pending} className="mt-1">
        Create account
      </Button>
    </form>
  );
}
