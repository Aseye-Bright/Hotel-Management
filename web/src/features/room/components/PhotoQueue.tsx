"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import { ACCEPT, MAX_IMAGES, MAX_MB, checkFile } from "../lib/images";

/** For a new room: pick photos now, they upload once the room has been saved. */
export default function PhotoQueue({ files, onChange, disabled }: { files: File[]; onChange: (files: File[]) => void; disabled?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();

  function onPick(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    const next = [...files];
    let problem: string | undefined;
    for (const f of picked) {
      if (next.length >= MAX_IMAGES) {
        problem = `Only ${MAX_IMAGES} photos per room.`;
        break;
      }
      const bad = checkFile(f);
      if (bad) {
        problem = `${f.name}: ${bad}`;
        continue;
      }
      next.push(f);
    }
    setError(problem);
    onChange(next);
  }

  return (
    <section aria-label="Photos" className="grid gap-2.5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-[13.5px] font-medium text-muted-foreground">Photos (optional)</h3>
        <span className="text-[12.5px] text-[var(--fy-faint)]">
          {files.length}/{MAX_IMAGES}
        </span>
      </div>
      {files.length > 0 ? (
        <ul className="grid gap-1.5">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-xl bg-muted px-3 py-2 text-[13.5px]">
              <span className="truncate">{f.name}</span>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${f.name}`}
                className="fy-focus grid h-7 w-7 flex-none place-items-center rounded-full text-muted-foreground hover:bg-card hover:text-foreground disabled:opacity-60"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <input ref={input} type="file" accept={ACCEPT} multiple hidden onChange={onPick} />
      <button
        type="button"
        disabled={disabled || files.length >= MAX_IMAGES}
        onClick={() => input.current?.click()}
        className="fy-ghost fy-focus inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ImagePlus className="h-[18px] w-[18px]" aria-hidden="true" />
        Add photos
      </button>
      <p className="text-[12.5px] text-[var(--fy-faint)]">They upload once the room is added. JPG, PNG or WebP, up to {MAX_MB} MB each.</p>
      {error ? (
        <p role="alert" className="text-[13px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
    </section>
  );
}