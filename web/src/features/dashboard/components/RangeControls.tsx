// hm:dash-v1
"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Download } from "lucide-react";
import Seg from "@/features/shared/components/ui/Seg";
import { RANGES, type RangeId } from "../lib/range";

export default function RangeControls({ range, from, to }: { range: RangeId; from: string; to: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  return (
    <>
      <div className={`transition-opacity duration-200 ${pending ? "opacity-60" : ""}`}>
        <Seg
          id="hm-range"
          label="Date range"
          value={range}
          options={RANGES.map((r) => ({ id: r.id, label: r.label }))}
          onChange={(id) => start(() => router.push(`${pathname}?range=${id}`, { scroll: false }))}
        />
      </div>
      <a
        href={`/dashboard/export?from=${from}&to=${to}`}
        download
        className="fy-ghost fy-focus inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-colors"
      >
        <Download className="h-5 w-5" />
        Export CSV
      </a>
    </>
  );
}
