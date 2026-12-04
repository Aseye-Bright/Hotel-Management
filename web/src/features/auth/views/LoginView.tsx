import { firstParam, type SearchParams } from "@/features/shared/types";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import AuthFooterLink from "../components/AuthFooterLink";
import AuthHeading from "../components/AuthHeading";
import GoogleButton from "../components/GoogleButton";
import LoginForm from "../components/LoginForm";
import { safeNext } from "../lib/redirects";

export default async function LoginView({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const next = safeNext(firstParam(params.next));
  const justReset = firstParam(params.reset) === "1";

  return (
    <>
      <AuthHeading title="Welcome back" subtitle="Sign in to manage your stay." />
      <div className="grid gap-4">
        {justReset ? <FormAlert tone="success">Password updated. Sign in with your new password.</FormAlert> : null}
        <GoogleButton next={next} />
        <LoginForm next={next} />
      </div>
      <AuthFooterLink text="New here?" href="/register" label="Create an account" />
    </>
  );
}
