// hm:dash-v1
"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { CardTitle } from "@/features/shared/components/ui/Card";
import Seg from "@/features/shared/components/ui/Seg";
import { E_OUT, E_P4, cardV } from "@/features/shared/lib/motion";
import { formatMoney, formatPercent } from "@/features/shared/lib/format";
import type { ChartPoint } from "../lib/overview";

type Metric = "revenue" | "occupancy";

export default function RevenueChart({ series, area }: { series: ChartPoint[]; area: string }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const barRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const [metric, setMetric] = useState<Metric>("revenue");
  const [sel, setSel] = useState(Math.max(0, series.length - 1));
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const id = useId();

  const idx = Math.min(sel, Math.max(0, series.length - 1));
  const values = series.map((p) => (metric === "revenue" ? p.revenue : p.occupancy));
  const max = Math.max(0, ...values);
  const text = (v: number) => (metric === "revenue" ? formatMoney(v) : formatPercent(v));
  const dense = series.length > 14;
  const step = Math.ceil(series.length / 7) || 1;
  // Phones only: with 30 or 12 bars, each fill is a slim bar centered in its column so neighbours don't touch.
  // From the tablet width up the bars fill their columns exactly as before.
  const slim = series.length > 14 ? "w-[6px]" : series.length > 7 ? "w-[14px]" : "";
  const barBox = slim ? `inset-y-0 left-0 right-0 mx-auto ${slim} sm:inset-0 sm:mx-0 sm:w-auto` : "inset-0";

  useLayoutEffect(() => {
    const place = () => {
      const c = cardRef.current;
      const b = barRefs.current[idx];
      const t = tipRef.current;
      if (!c || !b || !t) return;
      const cr = c.getBoundingClientRect();
      const br = b.getBoundingClientRect();
      const x = br.left + br.width / 2 - cr.left - t.offsetWidth / 2;
      setPos({
        x: Math.min(Math.max(8, x), cr.width - t.offsetWidth - 8),
        y: br.top - cr.top - t.offsetHeight - 12,
      });
    };
    place();
    const c = cardRef.current;
    if (!c) return;
    const ro = new ResizeObserver(place);
    ro.observe(c);
    return () => ro.disconnect();
  }, [idx, ready, metric, series.length]);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 950);
    return () => window.clearTimeout(t);
  }, []);

  const p = series[idx];
  return (
    <motion.section
      ref={(el: HTMLElement | null) => {
        cardRef.current = el;
      }}
      variants={cardV}
      style={{ gridArea: area }}
      aria-labelledby={`${id}-h`}
      className="relative flex min-w-0 flex-col rounded-[20px] bg-card p-[18px] shadow-[var(--fy-shadow)] sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CardTitle id={`${id}-h`}>Performance</CardTitle>
        <Seg id="hm-chart-metric" label="Chart metric" value={metric} onChange={setMetric} options={[{ id: "revenue", label: "Revenue" }, { id: "occupancy", label: "Occupancy" }]} />
      </div>
      <p className="sr-only">Bars show {metric} for each period. Hatched bars are periods with nothing recorded.</p>
      {series.length === 0 ? (
        <p className="mt-8 text-[14px] text-[var(--fy-faint)]">No stays recorded in this period.</p>
      ) : (
        <ol className={`mt-9 grid min-h-[190px] flex-1 gap-2 xl:min-h-[170px] ${dense ? "gap-[3px]" : "sm:gap-3"}`} style={{ gridTemplateColumns: `repeat(${series.length}, minmax(0, 1fr))` }}>
          {series.map((pt, i) => {
            const v = values[i];
            const h = max > 0 ? Math.max(6, (v / max) * 100) : 6;
            return (
              <li key={`${metric}-${pt.key}`} className="grid min-w-0 grid-rows-[1fr_auto] gap-2.5">
                <button
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                  type="button"
                  aria-label={`${pt.label}: ${text(v)}`}
                  aria-pressed={idx === i}
                  onPointerEnter={() => setSel(i)}
                  onFocus={() => setSel(i)}
                  onClick={() => setSel(i)}
                  style={{ height: `${h}%` }}
                  className="fy-focus relative min-h-3 w-full self-end overflow-hidden rounded-full [-webkit-tap-highlight-color:transparent]"
                >
                  <motion.span
                    initial={{ y: "101%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, ease: E_P4, delay: 0.55 + Math.min(i, 14) * 0.05 }}
                    className={`absolute rounded-[inherit] transition-[filter] hover:brightness-110 ${barBox} ${
                      v <= 0 ? "fy-hatch" : idx === i ? "bg-[var(--fy-strong)]" : "bg-[var(--fy-700)]"
                    }`}
                  />
                </button>
                <span aria-hidden="true" className={`h-4 whitespace-nowrap text-center text-xs ${idx === i ? "font-semibold text-foreground" : "text-[var(--fy-faint)]"}`}>
                  {i % step === 0 ? pt.axis : ""}
                </span>
              </li>
            );
          })}
        </ol>
      )}
      {p ? (
        <motion.div
          ref={tipRef}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ x: pos.x, y: pos.y, opacity: ready ? 1 : 0, scale: ready ? 1 : 0.8 }}
          transition={{ x: { duration: 0.45, ease: E_OUT }, y: { duration: 0.45, ease: E_OUT }, opacity: { duration: 0.3 }, scale: { type: "spring", bounce: 0, duration: 0.45 } }}
          className="fy-stem pointer-events-none absolute left-0 top-0 z-[2] whitespace-nowrap rounded-[7px] bg-card px-2 py-[3px] text-[11px] font-semibold shadow-[0_0_0_1px_var(--border),0_6px_16px_-8px_rgb(19_26_21/0.35)]"
        >
          {p.label} &middot; {text(values[idx] ?? 0)}
        </motion.div>
      ) : null}
    </motion.section>
  );
}
