// hm:shell-v1
"use client";

import { motion } from "motion/react";

export default function Seg<T extends string>({
  options,
  value,
  onChange,
  label,
  id,
  fill = false,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  id: string;
  /** Phones: stretch the bar over the full width and share it between the options. */
  fill?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`fy-noscroll relative max-w-full gap-0.5 overflow-x-auto rounded-full bg-card p-[5px] shadow-[var(--fy-shadow)] ${fill ? "flex w-full sm:inline-flex sm:w-auto" : "inline-flex"}`}
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={`fy-focus-in relative h-10 whitespace-nowrap rounded-full px-[18px] text-sm font-medium transition-colors duration-200 ${fill ? "flex-1 sm:flex-none" : "flex-none"} ${on ? "text-[#f2f8f4]" : "text-muted-foreground hover:text-foreground"}`}
          >
            {on ? (
              <motion.span
                layoutId={`${id}-pill`}
                className="fy-primary absolute inset-0 rounded-full"
                transition={{ type: "spring", bounce: 0, duration: 0.45 }}
              />
            ) : null}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}