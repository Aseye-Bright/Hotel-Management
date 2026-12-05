"use client";

import { useId, type SelectHTMLAttributes } from "react";

type Option = { value: string; label: string };

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "children"> & {
  label: string;
  name: string;
  options: Option[];
  error?: string;
};

const inputCls =
  "h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fy-600)_20%,transparent)] aria-[invalid=true]:border-[var(--fy-rose)]";

export default function SelectField({ label, error, options, ...rest }: SelectFieldProps) {
  const id = useId();
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-[13.5px] font-medium text-muted-foreground">
        {label}
      </label>
      <select {...rest} id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} className={inputCls}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-err`} className="text-[13px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}