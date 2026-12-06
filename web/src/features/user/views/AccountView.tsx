import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import { DetailRow } from "@/features/shared/components/ui/ListStates";
import { ROLE_LABEL } from "@/features/shared/constants/nav";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchMe } from "../api/queries";
import DeleteAccountCard from "../components/DeleteAccountCard";
import EmailCard from "../components/EmailCard";
import ResendVerification from "../components/ResendVerification";
import PasswordCard from "../components/PasswordCard";

/** The signed-in person's own account: details, password and deletion (all /users/me). Renders cards for the Settings page. */
export default async function AccountView() {
  const res = await fetchMe();
  if (!res.ok) return <FormAlert tone="error">{res.message}</FormAlert>;

  const u = res.data;
  const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || "Not set";
  const google = u.provider?.toLowerCase().includes("google");

  return (
    <>
      <Card label="My account">
        <CardTitle>My account</CardTitle>
        <dl className="mt-4 divide-y divide-border">
          <DetailRow label="Name">{name}</DetailRow>
          <DetailRow label="Email">
            {u.email ?? "Not set"}
            {u.emailVerified ? "" : " (not verified)"}
          </DetailRow>
          <DetailRow label="Role">{u.role ? ROLE_LABEL[u.role] : "Not set"}</DetailRow>
          <DetailRow label="Signs in with">{google ? "Google" : "Email"}</DetailRow>
          {u.createdAt ? <DetailRow label="Member since">{fmtDateTime(u.createdAt)}</DetailRow> : null}
        </dl>
      </Card>
      {u.emailVerified === false ? <ResendVerification /> : null}
      <EmailCard hasPassword={Boolean(u.hasPassword)} email={u.email} />
      <PasswordCard hasPassword={Boolean(u.hasPassword)} />
      <DeleteAccountCard hasPassword={Boolean(u.hasPassword)} />
    </>
  );
}