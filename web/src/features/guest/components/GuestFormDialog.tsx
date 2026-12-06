"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import TextField from "@/features/shared/components/ui/TextField";
import { saveGuest } from "../api/actions";
import { ID_TYPES, ID_TYPE_LABEL } from "../lib/constants";
import type { Guest } from "../types";

export default function GuestFormDialog({ guest, onClose }: { guest?: Guest; onClose: () => void }) {
  const [state, action, pending] = useActionState(saveGuest, null);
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
          <Dropdown label="ID type" showLabel variant="field" name="idType" defaultValue={v?.idType ?? guest?.idType ?? "NATIONAL_ID"} options={ID_TYPES.map((t) => ({ value: t, label: ID_TYPE_LABEL[t] }))} error={err.idType} />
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