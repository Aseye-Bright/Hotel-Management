// hm:shell-v1
import {
  BedDouble,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Receipt,
  ScrollText,
  Settings,
  UserCog,
  Users,
  CalendarRange,
  type LucideIcon,
} from "lucide-react";

export type Role = "ADMIN" | "RECEPTIONIST" | "GUEST";

export const ROLE_LABEL: Record<Role, string> = {
  ADMIN: "Administrator",
  RECEPTIONIST: "Receptionist",
  GUEST: "Guest",
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Which roles see this item. */
  roles: Role[];
  /** false = the page isn't built yet; shown greyed out with a "Soon" tag. Flip to true as each feature lands. */
  ready: boolean;
};

export type NavGroup = { id: string; label: string; items: NavItem[] };

const STAFF: Role[] = ["ADMIN", "RECEPTIONIST"];
const ADMIN: Role[] = ["ADMIN"];

/** Single place that decides what each role sees. Change `roles` here and the menu follows. */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "front-desk",
    label: "Front desk",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: STAFF, ready: true },
      { href: "/dashboard/reservations", label: "Reservations", icon: CalendarDays, roles: STAFF, ready: true },
      { href: "/dashboard/calendar", label: "Calendar", icon: CalendarRange, roles: STAFF, ready: true },
      { href: "/dashboard/rooms", label: "Rooms", icon: BedDouble, roles: STAFF, ready: true },
      { href: "/dashboard/guests", label: "Guests", icon: Users, roles: STAFF, ready: true },
      { href: "/dashboard/payments", label: "Payments", icon: CreditCard, roles: STAFF, ready: true },
    ],
  },
  {
    id: "management",
    label: "Management",
    items: [
      { href: "/dashboard/billing", label: "Billing", icon: Receipt, roles: ADMIN, ready: true },
      { href: "/dashboard/staff", label: "Staff", icon: UserCog, roles: ADMIN, ready: true },
      { href: "/dashboard/audit", label: "Audit log", icon: ScrollText, roles: ADMIN, ready: true },
      { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: STAFF, ready: true },
    ],
  },
];

export function navFor(role: Role): NavGroup[] {
  return NAV_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.roles.includes(role)) })).filter((g) => g.items.length > 0);
}

/** Longest ready href that matches the path, so /dashboard doesn't light up on /dashboard/rooms. */
export function activeHref(pathname: string, items: NavItem[]): string | undefined {
  let best: string | undefined;
  for (const i of items) {
    if (!i.ready) continue;
    const hit = pathname === i.href || pathname.startsWith(`${i.href}/`);
    if (hit && (!best || i.href.length > best.length)) best = i.href;
  }
  return best;
}
