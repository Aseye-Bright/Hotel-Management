"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import { saveProfile } from "../api/profile-actions";
import { ID_TYPES } from "../lib/profile";
import type { ActionState } from "../types";
import type { Profile } from "../types/profile";

const input = "fy-focus h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3 text-[14.5px] text-foreground";
const label = "mb-1.5 block px-1 text-[12.5px] font-medium text-muted-foreground";

export default function ProfileForm({
  defaults,
  cta = "Save profile",
}: {
  defaults: Pick<Profile, "firstName" | "lastName" | "phone" | "idType" | "idNumber">;
  cta?: string;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveProfile, null);

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-first" className={label}>
            First name
          </label>
          <input id="pf-first" name="firstName" type="text" autoComplete="given-name" defaultValue={defaults.firstName ?? ""} required className={input} />
        </div>
        <div>
          <label htmlFor="pf-last" className={label}>
            Last name
          </label>
          <input id="pf-last" name="lastName" type="text" autoComplete="family-name" defaultValue={defaults.lastName ?? ""} required className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="pf-phone" className={label}>
          Phone number
        </label>
        <input id="pf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="024 000 0000" defaultValue={defaults.phone ?? ""} required className={input} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-idtype" className={label}>
            ID type
          </label>
          <select id="pf-idtype" name="idType" defaultValue={defaults.idType ?? ""} required className={input}>
            <option value="" disabled>
              Choose one
            </option>
            {ID_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pf-idnum" className={label}>
            ID number
          </label>
          <input id="pf-idnum" name="idNumber" type="text" autoComplete="off" defaultValue={defaults.idNumber ?? ""} required className={input} />
        </div>
      </div>

      {state?.message ? (
        <p role={state.ok ? "status" : "alert"} className={`text-[13.5px] ${state.ok ? "text-[var(--fy-text)]" : "text-[var(--fy-rose)]"}`}>
          {state.message}
        </p>
      ) : null}

      <Button type="submit" loading={pending}>
        {cta}
      </Button>
    </form>
  );
}