"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { resendVerification } from "../api/email-actions";

export default function ResendVerification() {
  const [state, action, pending] = useActionState(resendVerification, null);

  return (
    <Card label="Verify your email">
      <CardTitle>Verify your email</CardTitle>
      <p className="mt-2 text-[14.5px] text-muted-foreground">Your email address is not verified yet. Check your inbox for the link, or ask for a new one.</p>
      <form action={action} className="mt-4 grid gap-2">
        <div className="sm:max-w-[280px]">
          <Button type="submit" variant="ghost" loading={pending}>
            Resend verification email
          </Button>
        </div>
        {state?.message ? (
          <p role="status" className={`text-[13.5px] ${state.ok ? "text-[var(--fy-600)]" : "text-[var(--fy-rose)]"}`}>
            {state.message}
          </p>
        ) : null}
      </form>
    </Card>
  );
}