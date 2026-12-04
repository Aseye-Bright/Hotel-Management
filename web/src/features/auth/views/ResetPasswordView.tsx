import { firstParam, type SearchParams } from "@/features/shared/types";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import AuthFooterLink from "../components/AuthFooterLink";
import AuthHeading from "../components/AuthHeading";
import ResetPasswordForm from "../components/ResetPasswordForm";

export default async function ResetPasswordView({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const token = firstParam(params.token) ?? firstParam(params.resetToken);

  if (!token) {
    return (
      <>
        <AuthHeading title="Reset link problem" />
        <FormAlert tone="error">This reset link is missing its token. Request a new one and try again.</FormAlert>
        <AuthFooterLink text="Need a new link?" href="/forgot-password" label="Request one" />
      </>
    );
  }

  return (
    <>
      <AuthHeading title="Choose a new password" subtitle="Pick something you haven't used before." />
      <ResetPasswordForm token={token} />
      <AuthFooterLink text="Remembered it?" href="/login" label="Back to sign in" />
    </>
  );
}
