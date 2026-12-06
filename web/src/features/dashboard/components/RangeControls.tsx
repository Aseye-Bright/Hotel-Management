// hm:dash-v1
"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, Download } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import Modal from "@/features/shared/components/ui/Modal";
import Seg from "@/features/shared/components/ui/Seg";
import { RANGES, type RangeId } from "../lib/range";

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Asks first, and says exactly which period the file will cover. */
function ExportDialog({ range, from, to, onClose }: { range: RangeId; from: string; to: string; onClose: () => void }) {
  const label = RANGES.find((r) => r.id === range)?.label ?? "";
  const start = () => {
    const a = document.createElement("a");
    a.href = `/dashboard/export?from=${from}&to=${to}`;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
    onClose();
  };
  return (
    <Modal title="Export CSV" onClose={onClose}>
      <div className="grid gap-4">
        <p className="text-[15px] text-muted-foreground">You are about to download the dashboard overview as a CSV file for this period.</p>
        <div className="grid gap-1 rounded-2xl bg-muted px-4 py-3.5">
          <span className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-[var(--fy-faint)]">Last {label}</span>
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            {day(from)} <span className="font-normal text-muted-foreground">to</span> {day(to)}
          </span>
        </div>
        <p className="text-[13px] text-[var(--fy-faint)]">Your device may ask you to confirm the download once more.</p>
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" onClick={start}>
            <Download className="h-5 w-5" aria-hidden="true" />
            Download
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default function RangeControls({ range, from, to }: { range: RangeId; from: string; to: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  const [exporting, setExporting] = useState(false);
  const go = (id: string) => start(() => router.push(`${pathname}?range=${id}`, { scroll: false }));
  const fade = `transition-opacity duration-200 ${pending ? "opacity-60" : ""}`;
  return (
    <>
      {/* Phones: our own two-column grid, so the range and Export CSV are exactly 50/50 whatever the parent does.
          sm and up: `contents` makes this wrapper disappear, so the layout is the same as before. */}
      <div className="grid w-full grid-cols-2 gap-2 sm:contents">
        <div className={`min-w-0 sm:hidden [&>*]:w-full [&_button]:w-full ${fade}`}>
          <Dropdown label="Date range" heading="Date range" icon={CalendarDays} value={range} onChange={go} options={RANGES.map((r) => ({ value: r.id, label: r.label }))} />
        </div>
        {/* Tablet and up: the same tabs as before. */}
        <div className={`hidden sm:block ${fade}`}>
          <Seg id="hm-range" label="Date range" value={range} options={RANGES.map((r) => ({ id: r.id, label: r.label }))} onChange={(id) => go(id)} />
        </div>
        <button
          type="button"
          onClick={() => setExporting(true)}
          className="fy-ghost fy-focus inline-flex h-11 min-w-0 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[14.5px] font-medium transition-colors sm:ml-auto lg:ml-0 sm:h-12 sm:w-auto sm:gap-2.5 sm:px-6 sm:text-[15px]"
        >
          <Download className="h-5 w-5" />
          Export CSV
        </button>
      </div>
      {exporting ? <ExportDialog range={range} from={from} to={to} onClose={() => setExporting(false)} /> : null}
    </>
  );
}