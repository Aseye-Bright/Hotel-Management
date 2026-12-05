import Link from "next/link";
import { siteConfig } from "@/features/shared/lib/site";
import { ROOMS_PATH } from "../lib/constants";

export default function PublicFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-muted px-5 py-4 text-[13px] text-muted-foreground sm:rounded-[26px]">
      <p>&copy; {siteConfig.name}. All rights reserved.</p>
      <nav aria-label="Footer" className="flex items-center gap-4">
        <Link href={ROOMS_PATH} className="fy-focus rounded-md hover:text-foreground">
          Rooms
        </Link>
        <Link href="/login" className="fy-focus rounded-md hover:text-foreground">
          Sign in
        </Link>
      </nav>
    </footer>
  );
}