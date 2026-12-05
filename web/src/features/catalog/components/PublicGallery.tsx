"use client";

import { useState } from "react";
import { BedDouble } from "lucide-react";

export default function PublicGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="grid aspect-[16/10] w-full place-items-center rounded-[20px] bg-muted text-[var(--fy-hatch)]">
        <BedDouble className="h-14 w-14" strokeWidth={1.5} aria-hidden="true" />
      </div>
    );
  }

  const current = images[Math.min(index, images.length - 1)];
  return (
    <div>
      <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current} alt={alt} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 ? (
        <ul className="fy-scroll mt-2.5 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, n) => (
            <li key={`${src}-${n}`} className="flex-none">
              <button
                type="button"
                onClick={() => setIndex(n)}
                aria-label={`Show photo ${n + 1}`}
                aria-current={n === index ? "true" : undefined}
                className={`fy-focus block h-16 w-24 overflow-hidden rounded-xl bg-muted transition-opacity ${n === index ? "ring-2 ring-[var(--fy-600)]" : "opacity-70 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}