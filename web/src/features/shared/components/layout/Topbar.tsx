// hm:shell-v1
"use client";

import { Suspense } from "react";
import { motion } from "motion/react";
import Logo from "@/features/shared/components/ui/Logo";
import { siteConfig } from "@/features/shared/lib/site";
import { E_OUT } from "@/features/shared/lib/motion";
import { navFor } from "@/features/shared/constants/nav";
import ThemeToggle from "./ThemeToggle";
import TopSearch from "./TopSearch";
import UserMenu from "./UserMenu";
import type { ShellUser } from "./types";

export default function Topbar({ user }: { user: ShellUser }) {
  const settings = navFor(user.role)
    .flatMap((g) => g.items)
    .find((i) => i.href === "/dashboard/settings" && i.ready);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: E_OUT, delay: 0.08 }}
      className="relative z-30 flex items-center gap-2 rounded-[22px] bg-muted p-2.5 sm:gap-3 sm:rounded-[26px] sm:px-4 sm:py-3"
    >
      <span className="flex items-center gap-2.5 lg:hidden">
        <Logo className="h-9 w-9 flex-none text-[var(--fy-mark)]" />
        <span className="truncate text-[17px] font-semibold tracking-[-0.02em] max-sm:sr-only">{siteConfig.name}</span>
      </span>
      <Suspense fallback={null}>
        <TopSearch />
      </Suspense>
      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        <ThemeToggle />
        <UserMenu user={user} settingsHref={settings?.href} />
      </div>
    </motion.header>
  );
}
