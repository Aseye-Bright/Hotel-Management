"use client";

import { useState } from "react";
import { BedDouble, ChevronLeft, ChevronRight } from "lucide-react";
import type { RoomImage } from "../types";

/** One large photo with previous and next buttons and a thumbnail strip. The cover photo comes first. */
export default function RoomGallery({ images, label }: { images: RoomImage[]; label: string }) {
  const [picked, setPicked] = useState(0);
  const list = [...images].sort((a, b) => Number(Boolean(b.cover)) - Number(Boolean(a.cover)));

  if (list.length === 0) {
    return (
      <div className="grid aspect-[3/2] sm:aspect-[4/3] place-items-center rounded-[14px] bg-muted text-center text-muted-foreground">
        <div className="grid justify-items-center gap-2">
          <BedDouble className="h-10 w-10 text-[var(--fy-hatch)]" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-[14px]">No photos yet</p>
        </div>
      </div>
    );
  }

  const index = Math.min(picked, list.length - 1);
  const current = list[index];
  const step = (d: number) => setPicked((index + d + list.length) % list.length);
  const nav = "fy-focus absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-foreground shadow-sm hover:bg-card";

  return (
    <div>
      <div className="relative aspect-[3/2] sm:aspect-[4/3] overflow-hidden rounded-[14px] bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.url} alt={`${label}, photo ${index + 1} of ${list.length}`} className="h-full w-full object-cover" />
        {list.length > 1 ? (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${nav} left-2.5`}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${nav} right-2.5`}>
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-2.5 right-2.5 rounded-full bg-card/90 px-2.5 py-1 text-[12px] font-medium">
              {index + 1} / {list.length}
            </span>
          </>
        ) : null}
      </div>
      {list.length > 1 ? (
        <ul className="mt-2.5 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {list.map((img, i) => (
            <li key={img.id ?? i}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === index}
                className={`fy-focus block aspect-square w-full overflow-hidden rounded-xl bg-muted ${i === index ? "shadow-[0_0_0_2px_var(--fy-600)]" : "opacity-75 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}