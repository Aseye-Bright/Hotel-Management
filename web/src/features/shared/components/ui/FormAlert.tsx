import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

export default function FormAlert({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: ReactNode;
}) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-[13.5px] leading-5 ${
        isError ? "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]" : "bg-[var(--fy-soft)] text-[var(--fy-text)]"
      }`}
    >
      {isError ? (
        <CircleAlert className="mt-px h-4 w-4 flex-none" aria-hidden="true" />
      ) : (
        <CircleCheck className="mt-px h-4 w-4 flex-none" aria-hidden="true" />
      )}
      <div>{children}</div>
    </div>
  );
}
