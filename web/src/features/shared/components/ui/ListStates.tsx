// hm:pay-v1
import type { ReactNode } from "react";
import Link from "next/link";
import FormAlert from "@/features/shared/components/ui/FormAlert";

export function LoadError({ message, href, back }: { message: string; href: string; back: string }) {
  return (
    <div className="mx-auto grid max-w-[520px] gap-4 pt-10">
      <FormAlert tone="error">{message}</FormAlert>
      <Link href={href} className="fy-ghost fy-focus inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium">
        {back}
      </Link>
    </div>
  );
}

export function EmptyList({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="grid place-items-center gap-2 rounded-[20px] bg-card px-6 py-14 text-center shadow-[var(--fy-shadow)]">
      <p className="font-medium">{title}</p>
      <p className="text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}

export function ListSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-label={label} className="animate-pulse">
      <div className="mb-6 h-10 w-56 rounded-full bg-card" />
      <div className="mb-4 h-9 w-full max-w-[520px] rounded-full bg-card" />
      <div className="grid gap-3 rounded-[20px] bg-card p-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-14 rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

export function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
      <dt className="text-[13.5px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words text-right text-[14.5px] font-medium">{children}</dd>
    </div>
  );
}
