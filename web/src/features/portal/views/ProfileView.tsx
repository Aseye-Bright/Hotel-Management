import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import { fetchProfile } from "../api/profile";
import ProfileForm from "../components/ProfileForm";
import { PORTAL_PATH } from "../lib/constants";
import { requireGuest } from "../lib/guard";
import { isComplete } from "../lib/profile";

export default async function ProfileView() {
  const user = await requireGuest();
  const res = await fetchProfile();
  if (!res.ok && res.status !== 404) return <LoadError message={res.message} href={`${PORTAL_PATH}/profile`} back="Try again" />;
  const p = res.ok ? res.data : undefined;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <Link href={PORTAL_PATH} className="fy-focus inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All trips
      </Link>

      <div className="px-1">
        <h1 className="text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.03em]">Your profile</h1>
        {user.email ? <p className="mt-1 text-[14px] text-muted-foreground">{user.email}</p> : null}
      </div>

      {!isComplete(p) ? <p className="rounded-2xl bg-[var(--fy-amber-bg)] px-4 py-3 text-[14px] font-medium text-[var(--fy-amber)]">Complete your profile to book a room.</p> : null}

      <Card>
        <ProfileForm
          defaults={{
            firstName: p?.firstName ?? user.firstName,
            lastName: p?.lastName ?? user.lastName,
            phone: p?.phone,
            idType: p?.idType,
            idNumber: p?.idNumber,
          }}
        />
      </Card>
    </div>
  );
}