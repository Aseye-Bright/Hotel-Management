import Link from "next/link";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import { RES_PATH } from "../lib/constants";

export default function ReservationsError({ message }: { status: number; message: string }) {
  return (
    <div className="mx-auto grid max-w-[520px] gap-4 pt-10">
      <FormAlert tone="error">{message}</FormAlert>
      <Link href={RES_PATH} className="fy-ghost fy-focus inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium">
        Back to reservations
      </Link>
    </div>
  );
}