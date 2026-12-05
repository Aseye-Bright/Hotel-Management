// hm:pay-v1
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PageLinks({ page, total, href }: { page: number; total: number; href: (page: number) => string }) {
  if (total <= 1) return null;
  const btn = "fy-focus grid h-10 w-10 place-items-center rounded-full bg-card shadow-[inset_0_0_0_1.5px_var(--border)] hover:bg-[var(--fy-soft)]";
  return (
    <nav aria-label="Pages" className="mt-5 flex items-center justify-center gap-3">
      {page > 1 ? (
        <Link href={href(page - 1)} className={btn} aria-label="Previous page">
          <ChevronLeft className="h-5 w-5" />
        </Link>
      ) : null}
      <p className="text-sm text-muted-foreground">
        Page <b className="font-semibold text-foreground">{page}</b> of {total}
      </p>
      {page < total ? (
        <Link href={href(page + 1)} className={btn} aria-label="Next page">
          <ChevronRight className="h-5 w-5" />
        </Link>
      ) : null}
    </nav>
  );
}
