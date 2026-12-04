"use client";

import { useActionState } from "react";
import Link from "next/link";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { loginAction } from "../api/actions";
import type { FormState } from "../types";

const initial: FormState = {};

export default function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="grid gap-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}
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
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password}
        labelAside={
          <Link href="/forgot-password" className="fy-focus rounded text-[13px] font-medium text-[var(--fy-text)] hover:underline">
            Forgot password?
          </Link>
        }
      />
      <Button type="submit" loading={pending} className="mt-1">
        Sign in
      </Button>
    </form>
  );
}
