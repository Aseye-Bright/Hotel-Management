// hm:shell-v1
"use client";

import { useCountUp } from "@/features/shared/hooks/useCountUp";

export default function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const v = useCountUp(value);
  return (
    <>
      {Math.round(v)}
      {suffix}
    </>
  );
}
