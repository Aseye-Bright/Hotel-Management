"use client";
// hm:searchpill-v1

import { useRef, useState } from "react";
import Dropdown from "@/features/shared/components/ui/Dropdown";

export type SearchField = { name: string; label: string; value?: string };

/**
 * One search box with a "search by" selector on the left. The input's name is the selected field,
 * so a surrounding form posts only that field. Switching field keeps what was typed.
 */
export default function SearchPill({ fields, className = "" }: { fields: SearchField[]; className?: string }) {
  const first = fields.find((f) => f.value) ?? fields[0];
  const [field, setField] = useState(first?.name ?? "");
  const [text, setText] = useState(first?.value ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  const cur = fields.find((f) => f.name === field) ?? fields[0];
  if (!cur) return null;
  const many = fields.length > 1;
  const hint = `Search by ${cur.label.toLowerCase()}`;

  return (
    <div className={`flex h-11 min-w-0 flex-1 items-center gap-1 rounded-full bg-card p-1 has-[input:focus-visible]:shadow-[0_0_0_3px_var(--card),0_0_0_5px_var(--fy-600)] sm:max-w-[420px] ${className}`}>
      {many ? (
        <>
          <Dropdown
            variant="inline"
            label="Search by"
            heading="Search by"
            value={field}
            onChange={(v) => {
              setField(v);
              inputRef.current?.focus();
            }}
            options={fields.map((f) => ({ value: f.name, label: f.label }))}
            className="flex-none"
          />
          <span aria-hidden="true" className="h-5 w-px flex-none bg-border" />
        </>
      ) : null}
      <input
        ref={inputRef}
        name={cur.name}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={80}
        autoComplete="off"
        placeholder={hint}
        aria-label={hint}
        className={`h-9 min-w-0 flex-1 bg-transparent text-[14.5px] text-foreground outline-none placeholder:text-[var(--fy-faint)] ${many ? "px-3" : "px-4"}`}
      />
    </div>
  );
}