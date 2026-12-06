import Link from "next/link";
import { firstParam, type SearchParams } from "@/features/shared/types";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import AuthHeading from "../components/AuthHeading";
import { confirmEmailChange } from "../api/confirm";

export default async function ConfirmEmailView({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const token = firstParam(params.token);
  const result = token ? await confirmEmailChange(token) : null;

  return (
    <>
      <AuthHeading title={result?.ok ? "Email updated" : "Confirm your new email"} />
      <div className="grid gap-4">
        {result?.ok ? (
          <FormAlert tone="success">Your email address has been changed. Use the new address the next time you sign in.</FormAlert>
        ) : (
          <FormAlert tone="error">
            {result ? result.error : "This confirmation link is missing its token. Open the link from your email again."}
          </FormAlert>
        )}
        <Link href="/login" className="fy-primary fy-focus inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium">
          Go to sign in
        </Link>
      </div>
    </>
  );
}