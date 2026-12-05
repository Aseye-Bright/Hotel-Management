import { redirect } from "next/navigation";
import { getUser } from "@/features/auth/lib/user";
import Card from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import AccountView from "@/features/user/views/AccountView";
import { fetchSettings } from "../api/queries";
import SettingsForm from "../components/SettingsForm";

/** Admins see the hotel settings first; everyone sees their own account below. */
export default async function SettingsView() {
  const user = await getUser();
  if (!user) redirect("/logout");
  const isAdmin = user.role === "ADMIN";
  const hotel = isAdmin ? await fetchSettings() : null;

  return (
    <>
      <ViewHead id="hm-h-settings" title="Settings" sub={isAdmin ? "Hotel payments and booking rules, and your own account." : "Manage your own account."} />
      <div className="grid gap-5">
        {hotel ? (
          hotel.ok ? (
            <Card label="Hotel settings">
              <SettingsForm settings={hotel.data} />
            </Card>
          ) : (
            <FormAlert tone="error">{hotel.message}</FormAlert>
          )
        ) : null}
        <AccountView />
      </div>
    </>
  );
}