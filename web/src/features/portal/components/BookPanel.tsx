import { getViewer } from "@/features/catalog/api/viewer";
import { fetchProfile } from "../api/profile";
import { isComplete } from "../lib/profile";
import BookingForm from "./BookingForm";
import ProfileForm from "./ProfileForm";

type Props = { roomId: string; checkInDate: string; checkOutDate: string; capacity: number; defaultGuests: number };

/** Guests must complete their profile once before they can book. Until then the profile form takes the booking form's place. */
export default async function BookPanel(props: Props) {
  const [user, res] = await Promise.all([getViewer(), fetchProfile()]);
  // A failed lookup other than "no profile yet" falls through to the booking form, and the backend has the final say.
  const needsProfile = res.ok ? !isComplete(res.data) : res.status === 404;
  if (!needsProfile) return <BookingForm {...props} />;

  const p = res.ok ? res.data : undefined;
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Complete your profile to book</h2>
        <p className="mt-1 text-[13.5px] text-muted-foreground">We need a few details before we can hold a room for you. You only do this once.</p>
      </div>
      <ProfileForm
        cta="Save and continue"
        defaults={{
          firstName: p?.firstName ?? user?.firstName,
          lastName: p?.lastName ?? user?.lastName,
          phone: p?.phone,
          idType: p?.idType,
          idNumber: p?.idNumber,
        }}
      />
    </div>
  );
}