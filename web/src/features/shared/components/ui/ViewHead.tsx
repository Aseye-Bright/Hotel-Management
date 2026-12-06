// hm:shell-v1
"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fileV } from "@/features/shared/lib/motion";
import RiseTitle from "./RiseTitle";

export default function ViewHead({ title, sub, id, children, spread = false }: { title: string; sub: string; id: string; children?: ReactNode; spread?: boolean }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-1 sm:mb-6 sm:px-0">
      <div>
        <RiseTitle text={title} id={id} />
        <motion.p variants={fileV} className="mt-1.5 text-muted-foreground">
          {sub}
        </motion.p>
      </div>
      {children ? (
        <motion.div variants={fileV} className={`flex w-full flex-wrap gap-3 sm:w-auto [&>*]:flex-1 sm:[&>*]:flex-none ${spread ? "sm:grow lg:grow-0" : ""}`}>
          {children}
        </motion.div>
      ) : null}
    </div>
  );
}
