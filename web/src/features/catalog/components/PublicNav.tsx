import Link from "next/link";
import Logo from "@/features/shared/components/ui/Logo";
import ThemeToggle from "@/features/shared/components/layout/ThemeToggle";
import UserMenu from "@/features/shared/components/layout/UserMenu";
import type { ShellUser } from "@/features/shared/components/layout/types";
import type { Role } from "@/features/shared/constants/nav";
import { siteConfig } from "@/features/shared/lib/site";
import { getViewer } from "../api/viewer";
import { ROOMS_PATH } from "../lib/constants";

const link =
  "fy-focus rounded-full px-3.5 py-2 text-[14.5px] font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground";

export default async function PublicNav({ themeToggle = true }: { themeToggle?: boolean } = {}) {
  const user = await getViewer();
  const role: Role = user?.role ?? "GUEST";
  const staff = role === "ADMIN" || role === "RECEPTIONIST";

  const shellUser: ShellUser | null = user
    ? {
        name: [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || "Account",
        firstName: user.firstName ?? "",
        email: user.email ?? "",
        role,
      }
    : null;

  return (
    <header className="relative z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-[22px] bg-muted p-2.5 sm:flex sm:gap-3 sm:rounded-[26px] sm:px-4 sm:py-3">
      <Link href="/" className="fy-focus flex items-center gap-2.5 justify-self-start rounded-full pr-2">
        <Logo className="h-9 w-9 flex-none text-[var(--fy-mark)]" />
        <span className="hidden truncate text-[17px] font-semibold tracking-[-0.02em] sm:inline">{siteConfig.name}</span>
      </Link>

      <nav aria-label="Main" className="flex items-center gap-1">
        <Link href={ROOMS_PATH} className={link}>
          Rooms
        </Link>
        {user ? (
          <Link href={staff ? "/dashboard" : "/portal"} className={link}>
            {staff ? "Dashboard" : "My trips"}
          </Link>
        ) : null}
      </nav>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        {themeToggle ? <ThemeToggle /> : null}
        {shellUser ? (
          <UserMenu user={shellUser} settingsHref={staff ? "/dashboard/settings" : "/portal/account"} />
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className="fy-ghost fy-focus inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium transition-colors">
              Sign in
            </Link>
            <Link href="/register" className="fy-primary fy-focus hidden h-10 items-center rounded-full px-4 text-[14px] font-medium transition-colors sm:inline-flex">
              Create account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}