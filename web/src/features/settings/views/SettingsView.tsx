import { redirect } from "next/navigation";
import { getUser } from "@/features/auth/lib/user";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import AccountView from "@/features/user/views/AccountView";
import { fetchSettings } from "../api/queries";
import SettingsTabs from "../components/SettingsTabs";

/** Admins get the hotel settings in their own sections plus their account; everyone else just sees their account. */
export default async function SettingsView() {
  const user = await getUser();
  if (!user) redirect("/logout");
  const isAdmin = user.role === "ADMIN";
  const hotel = isAdmin ? await fetchSettings() : null;

  return (
    <>
      <ViewHead id="hm-h-settings" title="Settings" sub={isAdmin ? "Hotel payments and booking rules, and your own account." : "Manage your own account."} />
      <div className="grid gap-5">
        {hotel && !hotel.ok ? <FormAlert tone="error">{hotel.message}</FormAlert> : null}
        <SettingsTabs settings={hotel?.ok ? hotel.data : null} account={<AccountView />} />
      </div>
    </>
  );
}