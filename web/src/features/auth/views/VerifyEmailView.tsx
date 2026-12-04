import Link from "next/link";
import { firstParam, type SearchParams } from "@/features/shared/types";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import AuthHeading from "../components/AuthHeading";
import { verifyEmail } from "../api/verify";

export default async function VerifyEmailView({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const token = firstParam(params.token);
  const result = token ? await verifyEmail(token) : null;

  return (
    <>
      <AuthHeading title={result?.ok ? "Email verified" : "Verify your email"} />
      <div className="grid gap-4">
        {result?.ok ? (
          <FormAlert tone="success">Your email is confirmed. You can sign in now.</FormAlert>
        ) : (
          <FormAlert tone="error">
            {result ? result.error : "This verification link is missing its token. Open the link from your email again."}
          </FormAlert>
        )}
        <Link href="/login" className="fy-primary fy-focus inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium">
          Go to sign in
        </Link>
      </div>
    </>
  );
}
