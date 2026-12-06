// hm:dash-v1
"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, Download } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import Seg from "@/features/shared/components/ui/Seg";
import { RANGES, type RangeId } from "../lib/range";

export default function RangeControls({ range, from, to }: { range: RangeId; from: string; to: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  const go = (id: string) => start(() => router.push(`${pathname}?range=${id}`, { scroll: false }));
  const fade = `transition-opacity duration-200 ${pending ? "opacity-60" : ""}`;
  return (
    // Phones: our own two-column grid, so the range and Export CSV are exactly 50/50 whatever the parent does.
    // sm and up: `contents` makes this wrapper disappear, so the layout is the same as before.
    <div className="grid w-full grid-cols-2 gap-2 sm:contents">
      <div className={`min-w-0 sm:hidden [&>*]:w-full [&_button]:w-full ${fade}`}>
        <Dropdown label="Date range" heading="Date range" icon={CalendarDays} value={range} onChange={go} options={RANGES.map((r) => ({ value: r.id, label: r.label }))} />
      </div>
      {/* Tablet and up: the same tabs as before. */}
      <div className={`hidden sm:block ${fade}`}>
        <Seg id="hm-range" label="Date range" value={range} options={RANGES.map((r) => ({ id: r.id, label: r.label }))} onChange={(id) => go(id)} />
      </div>
      <a
        href={`/dashboard/export?from=${from}&to=${to}`}
        download
        className="fy-ghost fy-focus inline-flex h-11 min-w-0 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[14.5px] font-medium transition-colors sm:h-12 sm:w-auto sm:gap-2.5 sm:px-6 sm:text-[15px]"
      >
        <Download className="h-5 w-5" />
        Export CSV
      </a>
    </div>
  );
}