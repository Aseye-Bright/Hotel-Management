// hm:dash-v1
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { useCountUp } from "@/features/shared/hooks/useCountUp";
import { formatMoney } from "@/features/shared/lib/format";

type Format = "number" | "money" | "percent";

const show = (f: Format, v: number) =>
  f === "money" ? formatMoney(Math.round(v)) : f === "percent" ? `${(Math.round(v * 10) / 10).toFixed(1)}%` : String(Math.round(v));

/** Phones only: money from 10,000 up is shown short (12.3K, 1.2M) and a tap on it shows the exact figure. */
const COMPACT_FROM = 10000;
const compact = (n: number) => {
  const [d, unit] = n >= 1e9 ? [n / 1e9, "B"] : n >= 1e6 ? [n / 1e6, "M"] : [n / 1e3, "K"];
  return `${d >= 100 ? Math.round(d) : Math.round(d * 10) / 10}${unit}`;
};

export default function StatCard({
  title,
  value,
  format = "number",
  note,
  trend,
  trendUnit = "%",
  hero,
  area,
}: {
  title: string;
  value: number;
  format?: Format;
  note: string;
  trend?: number;
  trendUnit?: string;
  hero?: boolean;
  area: string;
}) {
  const v = useCountUp(value);
  const [exact, setExact] = useState(false);
  const hasTrend = trend !== undefined && Number.isFinite(trend);
  const down = hasTrend && (trend as number) < 0;
  const text = show(format, v);
  const long = text.length > 9;
  const canCompact = format === "money" && Math.abs(Math.round(v)) >= COMPACT_FROM;
  // Phones: one size for every card so the figures sit in the same place (a little smaller once tapped open to the exact amount).
  const phoneSize = canCompact && exact ? "text-[24px]" : "text-[32px]";
  const size = `${phoneSize} ${long ? "sm:text-[34px] xl:text-[28px] 2xl:text-[38px]" : "sm:text-[44px] xl:text-[38px] 2xl:text-[48px]"}`;
  // Money: the currency symbol is set smaller than the digits, so every card's figure reads at the same size.
  const money = format === "money" ? /^([-\u2212]?)(\D*?)(\d.*)$/.exec(text) : null;
  const symbol = money?.[2].trim();
  const sym = symbol ? <span className="ml-[0.15em] text-[0.5em] tracking-normal">{symbol}</span> : null;
  const full = money ? (
    <>
      {money[1]}
      {money[3]}
      {sym}
    </>
  ) : (
    text
  );
  const short = money ? (
    <>
      {money[1]}
      {compact(Math.abs(Math.round(v)))}
      {sym}
    </>
  ) : (
    text
  );
  return (
    <Card as="article" area={area} lift className={`flex min-h-[150px] flex-col xl:min-h-[164px] ${hero ? "fy-hero" : ""}`}>
      {/* Phones: the title always gets two lines of room and sits in the middle of them, so the figure below never moves. */}
      <h2 className="flex min-h-[38px] items-center text-[14.5px] font-medium tracking-[-0.015em] sm:block sm:min-h-0 sm:text-[16.5px]">{title}</h2>
      <p className={`mt-1 flex h-10 items-center whitespace-nowrap font-semibold leading-none tracking-[-0.04em] sm:mb-2 sm:mt-auto sm:block sm:h-auto sm:pt-3 ${size}`}>
        <span>
          {canCompact ? (
            <>
              <button type="button" aria-pressed={exact} title="Tap to switch between short and exact" onClick={() => setExact((e) => !e)} className="fy-focus cursor-pointer rounded-md text-left sm:hidden">
                <span className={exact ? "" : "underline decoration-dotted decoration-1 underline-offset-[6px]"}>{exact ? full : short}</span>
              </button>
              <span className="hidden sm:inline">{full}</span>
            </>
          ) : (
            full
          )}
        </span>
      </p>
      <p className={`mt-1.5 flex flex-wrap items-start gap-x-2 gap-y-1 text-[11.5px] sm:mt-0 sm:items-center sm:text-[13px] ${hero ? "text-[#b9e6cb]" : "text-muted-foreground"}`}>
        {hasTrend ? (
          <span
            className={`inline-flex items-center gap-px rounded-[5px] px-1 text-[10.5px] leading-4 shadow-[inset_0_0_0_1px_currentColor] ${down && !hero ? "text-[var(--fy-rose)]" : ""}`}
          >
            {Math.abs(trend as number).toFixed(1)}
            {trendUnit}
            {down ? <ChevronDown className="h-2.5 w-2.5" strokeWidth={2.6} /> : <ChevronUp className="h-2.5 w-2.5" strokeWidth={2.6} />}
          </span>
        ) : null}
        {note}
      </p>
    </Card>
  );
}