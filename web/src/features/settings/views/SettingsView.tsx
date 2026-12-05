import { requireAdmin } from "@/features/auth/lib/guard";
import Card from "@/features/shared/components/ui/Card";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fetchSettings } from "../api/queries";
import SettingsForm from "../components/SettingsForm";
import { SETTINGS_PATH } from "../lib/constants";

export default async function SettingsView() {
  await requireAdmin();
  const res = await fetchSettings();
  if (!res.ok) return <LoadError message={res.message} href={SETTINGS_PATH} back="Back to settings" />;

  return (
    <>
      <ViewHead id="hm-h-settings" title="Settings" sub="Where deposits are paid, and the rules for holding and cancelling bookings." />
      <Card label="Hotel settings">
        <SettingsForm settings={res.data} />
      </Card>
    </>
  );
}