"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { CalendarCheck, Smartphone, UserRound, type LucideIcon } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import SettingsForm, { type HotelSection } from "./SettingsForm";
import type { Settings } from "../types";

type TabId = HotelSection | "account";

const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "momo", label: "Mobile money", icon: Smartphone },
  { id: "rules", label: "Booking rules", icon: CalendarCheck },
  { id: "account", label: "Account", icon: UserRound },
];

/** The template's settings layout: a small column of sections on the left, one section at a time on the right. */
export default function SettingsTabs({ settings, account }: { settings: Settings | null; account: ReactNode }) {
  const uid = useId();
  const [tab, setTab] = useState<TabId>("momo");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // Staff without hotel settings only have their account, so there is nothing to switch between.
  if (!settings) return <>{account}</>;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const steps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const n = steps[e.key];
    const j = n !== undefined ? (i + n + TABS.length) % TABS.length : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : -1;
    if (j < 0) return;
    e.preventDefault();
    setTab(TABS[j].id);
    refs.current[j]?.focus();
  };

  return (
    <div className="grid items-start gap-3 md:grid-cols-[220px_minmax(0,1fr)] md:gap-4 xl:max-w-[1080px] xl:grid-cols-[260px_minmax(0,1fr)]">
      <Card className="!p-2 sm:!p-2.5 md:self-start" label="Settings sections">
        <div role="tablist" aria-label="Settings sections" onKeyDown={onKey} className="grid grid-cols-3 gap-1 md:flex md:flex-col">
          {TABS.map((t, i) => {
            const on = t.id === tab;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(t.id)}
                className={`fy-focus-in relative flex h-11 min-w-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-2 text-[13.5px] font-medium transition-colors duration-300 sm:px-4 sm:text-[14.5px] md:flex-none md:justify-start ${
                  on ? "text-[#f2f8f4]" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {on ? <motion.span layoutId="hm-set-pill" className="fy-primary absolute inset-0 rounded-full" transition={{ type: "spring", bounce: 0, duration: 0.45 }} /> : null}
                <Icon className="relative hidden h-[18px] w-[18px] flex-none sm:block" strokeWidth={1.9} aria-hidden="true" />
                <span className="relative truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${tab}`} className="min-w-0">
        {/* Both stay mounted so nothing typed is lost when you switch sections. */}
        <div className={tab === "account" ? "hidden" : ""}>
          <Card label="Hotel settings">
            <SettingsForm settings={settings} section={tab === "rules" ? "rules" : "momo"} onSection={setTab} />
          </Card>
        </div>
        <div className={tab === "account" ? "grid gap-5" : "hidden"}>{account}</div>
      </div>
    </div>
  );
}