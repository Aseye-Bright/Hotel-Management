"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Script from "next/script";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import { googleLoginAction } from "../api/actions";

type GoogleId = {
  initialize: (config: { client_id: string; callback: (response: { credential: string }) => void }) => void;
  renderButton: (element: HTMLElement, options: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

// Google warns when initialize() runs more than once per page load. So it runs once,
// and the callback looks up the latest handler (which knows the current `next`) when it fires.
let initialized = false;
let handleCredential: ((credential: string) => void) | null = null;

export default function GoogleButton({ next }: { next?: string }) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string>();
  const [, startTransition] = useTransition();

  useEffect(() => {
    handleCredential = (credential) => {
      startTransition(async () => {
        const result = await googleLoginAction(credential, next);
        if (result?.error) setError(result.error);
      });
    };
    return () => {
      handleCredential = null;
    };
  }, [next]);

  useEffect(() => {
    if (!ready || !clientId || !holder.current || !window.google) return;
    const id = window.google.accounts.id;
    if (!initialized) {
      id.initialize({ client_id: clientId, callback: ({ credential }) => handleCredential?.(credential) });
      initialized = true;
    }
    id.renderButton(holder.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      width: Math.max(200, Math.min(400, Math.round(holder.current.clientWidth) || 340)),
    });
  }, [ready, clientId]);

  if (!clientId) return null;

  return (
    <div className="grid grid-cols-1 gap-3">
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={holder} className="flex min-h-[44px] min-w-0 justify-center overflow-hidden" />
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
      <div className="flex items-center gap-3 text-[12.5px] text-[var(--fy-faint)]">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
    </div>
  );
}