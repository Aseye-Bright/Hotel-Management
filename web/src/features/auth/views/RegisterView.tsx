import AuthFooterLink from "../components/AuthFooterLink";
import AuthHeading from "../components/AuthHeading";
import GoogleButton from "../components/GoogleButton";
import RegisterForm from "../components/RegisterForm";

export default function RegisterView() {
  return (
    <>
      <AuthHeading title="Create your account" subtitle="Book rooms and track your reservations." />
      <div className="grid gap-4">
        <GoogleButton />
        <RegisterForm />
      </div>
      <AuthFooterLink text="Already have an account?" href="/login" label="Sign in" />
    </>
  );
}
