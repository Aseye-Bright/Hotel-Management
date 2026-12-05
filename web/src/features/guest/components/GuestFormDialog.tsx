"use client";

import { useActionState, useEffect, useId } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import TextField from "@/features/shared/components/ui/TextField";
import { saveGuest } from "../api/actions";
import { ID_TYPES, ID_TYPE_LABEL } from "../lib/constants";
import type { Guest } from "../types";

const inputCls =
  "h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fy-600)_20%,transparent)] aria-[invalid=true]:border-[var(--fy-rose)]";

export default function GuestFormDialog({ guest, onClose }: { guest?: Guest; onClose: () => void }) {
  const [state, action, pending] = useActionState(saveGuest, null);
  const uid = useId();
  const v = state?.values;
  const err = state?.errors ?? {};

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title={guest ? "Edit guest" : "Add a guest"} onClose={onClose}>
      <form action={action} className="grid gap-4">
        {guest?.id ? <input type="hidden" name="id" value={guest.id} /> : null}
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="First name" name="firstName" autoComplete="off" required defaultValue={v?.firstName ?? guest?.firstName ?? ""} error={err.firstName} />
          <TextField label="Last name" name="lastName" autoComplete="off" required defaultValue={v?.lastName ?? guest?.lastName ?? ""} error={err.lastName} />
        </div>
        <TextField label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="off" required defaultValue={v?.phone ?? guest?.phone ?? ""} error={err.phone} />
        <TextField label="Email (optional)" name="email" type="email" autoComplete="off" defaultValue={v?.email ?? guest?.email ?? ""} error={err.email} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid content-start gap-1.5">
            <label htmlFor={`${uid}-idt`} className="text-[13.5px] font-medium text-muted-foreground">
              ID type
            </label>
            <select id={`${uid}-idt`} name="idType" required defaultValue={v?.idType ?? guest?.idType ?? "NATIONAL_ID"} aria-invalid={err.idType ? true : undefined} className={inputCls}>
              {ID_TYPES.map((t) => (
                <option key={t} value={t}>
                  {ID_TYPE_LABEL[t]}
                </option>
              ))}
            </select>
            {err.idType ? <p className="text-[13px] text-[var(--fy-rose)]">{err.idType}</p> : null}
          </div>
          <TextField label="ID number" name="idNumber" autoComplete="off" required defaultValue={v?.idNumber ?? guest?.idNumber ?? ""} error={err.idNumber} />
        </div>

        <div className="mt-1 grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={pending}>
            {guest ? "Save changes" : "Add guest"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}