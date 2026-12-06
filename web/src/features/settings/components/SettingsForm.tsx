"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { motion } from "motion/react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import TextField from "@/features/shared/components/ui/TextField";
import { saveSettings } from "../api/actions";
import { NETWORK_OPTIONS } from "../lib/constants";
import type { Settings } from "../types";

export type HotelSection = "momo" | "rules";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Both sections live in one form, so Save sends everything. The tabs only choose which section is showing. */
export default function SettingsForm({ settings, section = "momo", onSection }: { settings: Settings; section?: HotelSection; onSection?: (s: HotelSection) => void }) {
  const [state, action, pending] = useActionState(saveSettings, null);
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const v = state?.values;
  const err = state?.errors ?? {};
  const num = (n?: number) => (n === undefined ? "" : String(n));

  // A bad field inside the hidden section would block Save without a word, so bring that section forward.
  useEffect(() => {
    const f = formRef.current;
    if (!f || !onSection) return;
    let switching = false;
    const onInvalid = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (switching || t.offsetParent !== null) return;
      const s = t.closest<HTMLElement>("[data-section]")?.dataset.section;
      if (s !== "momo" && s !== "rules") return;
      switching = true;
      onSection(s);
      window.setTimeout(() => {
        switching = false;
        t.reportValidity?.();
      }, 80);
    };
    f.addEventListener("invalid", onInvalid, true);
    return () => f.removeEventListener("invalid", onInvalid, true);
  }, [onSection]);

  // Same for errors that come back from the server.
  useEffect(() => {
    if (!state || state.ok) return;
    const momoBad = Boolean(err.momoNetwork || err.momoNumber || err.momoAccountName);
    const rulesBad = Boolean(err.depositPercent || err.holdMinutes || err.freeCancellationHours);
    if (section === "momo" && !momoBad && rulesBad) onSection?.("rules");
    if (section === "rules" && !rulesBad && momoBad) onSection?.("momo");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form ref={formRef} action={action} className="grid gap-7">
      {state && !state.ok && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <motion.section
        data-section="momo"
        aria-labelledby={`${uid}-momo`}
        initial={false}
        animate={section === "momo" ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`gap-4 ${section === "momo" ? "grid" : "hidden"}`}
      >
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
      </motion.section>

      <motion.section
        data-section="rules"
        aria-labelledby={`${uid}-rules`}
        initial={false}
        animate={section === "rules" ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`gap-4 ${section === "rules" ? "grid" : "hidden"}`}
      >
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
      </motion.section>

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