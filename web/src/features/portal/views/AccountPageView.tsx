import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccountView from "@/features/user/views/AccountView";
import { PORTAL_PATH } from "../lib/constants";
import { requireGuest } from "../lib/guard";

export default async function AccountPageView() {
  await requireGuest();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <Link href={PORTAL_PATH} className="fy-focus inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All trips
      </Link>
      <div className="px-1">
        <h1 className="text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.03em]">Account</h1>
        <p className="mt-1 text-[14px] text-muted-foreground">
          Your sign-in details.{" "}
          <Link href={`${PORTAL_PATH}/profile`} className="fy-focus rounded-md font-medium text-[var(--fy-text)] underline">
            Edit your guest profile
          </Link>
        </p>
      </div>
      <AccountView />
    </div>
  );
}