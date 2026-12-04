import AuthFooterLink from "../components/AuthFooterLink";
import AuthHeading from "../components/AuthHeading";
import ForgotPasswordForm from "../components/ForgotPasswordForm";

export default function ForgotPasswordView() {
  return (
    <>
      <AuthHeading title="Forgot your password?" subtitle="Enter your email and we'll send you a link to reset it." />
      <ForgotPasswordForm />
      <AuthFooterLink text="Remembered it?" href="/login" label="Back to sign in" />
    </>
  );
}
