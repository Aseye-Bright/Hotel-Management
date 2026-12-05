// hm:shell-v1
"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import TabBar from "./TabBar";
import PageTransition from "./PageTransition";
import type { ShellUser } from "./types";

export default function AppShell({ user, children }: { user: ShellUser; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-[100rem] gap-[14px] p-2.5 sm:p-[14px] lg:h-[100dvh] lg:min-h-0 lg:overflow-hidden">
        <Sidebar user={user} />
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 sm:gap-[14px] lg:min-h-0">
          <Topbar user={user} />
          <main className="fy-scroll min-w-0 flex-1 rounded-[22px] bg-muted px-2.5 pb-28 pt-6 sm:rounded-[26px] sm:px-[22px] lg:min-h-0 lg:overflow-y-auto lg:pb-[22px]">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>
      <TabBar role={user.role} />
    </MotionConfig>
  );
}
