// hm:shell-v1
"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { viewV } from "@/features/shared/lib/motion";

/** Re-runs the staggered card entrance on every page change inside the shell. */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div key={pathname} variants={viewV} initial="hidden" animate="show" className="lg:flex lg:min-h-full lg:flex-col">
      {children}
    </motion.div>
  );
}
