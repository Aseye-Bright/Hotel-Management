// hm:dash-v1
"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { useCountUp } from "@/features/shared/hooks/useCountUp";
import { formatMoney } from "@/features/shared/lib/format";

type Format = "number" | "money" | "percent";

const show = (f: Format, v: number) =>
  f === "money" ? formatMoney(Math.round(v)) : f === "percent" ? `${(Math.round(v * 10) / 10).toFixed(1)}%` : String(Math.round(v));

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
  const hasTrend = trend !== undefined && Number.isFinite(trend);
  const down = hasTrend && (trend as number) < 0;
  const text = show(format, v);
  const long = text.length > 9;
  const size = long ? "text-[28px] sm:text-[34px] xl:text-[28px] 2xl:text-[38px]" : "text-[36px] sm:text-[44px] xl:text-[38px] 2xl:text-[48px]";
  // Money: the currency symbol is set smaller than the digits, so every card's figure reads at the same size.
  const money = format === "money" ? /^([-\u2212]?)(\D*?)(\d.*)$/.exec(text) : null;
  const symbol = money?.[2].trim();
  return (
    <Card as="article" area={area} lift className={`flex min-h-[150px] flex-col xl:min-h-[164px] ${hero ? "fy-hero" : ""}`}>
      <h2 className="text-[14.5px] font-medium tracking-[-0.015em] sm:text-[16.5px]">{title}</h2>
      <p className={`mb-2 mt-auto whitespace-nowrap pt-3 font-semibold leading-none tracking-[-0.04em] ${size}`}>
        {money ? (
          <>
            {money[1]}
            {money[3]}
            {symbol ? <span className="ml-[0.15em] text-[0.5em] tracking-normal">{symbol}</span> : null}
          </>
        ) : (
          text
        )}
      </p>
      <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] sm:text-[13px] ${hero ? "text-[#b9e6cb]" : "text-muted-foreground"}`}>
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
